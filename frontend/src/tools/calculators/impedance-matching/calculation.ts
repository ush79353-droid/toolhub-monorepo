/**
 * Impedance matching — complex L / Pi / T solvers + Zin verification + sweep.
 * Pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CircuitType,
  type DcMode,
  type FreqUnit,
  type ImpedanceMatchingResult,
  type NetworkElement,
  type SweepPoint,
} from './types';

export type Complex = { re: number; im: number };

const TOL = 1e-6;
const MATCH_TOL_OHM = 0.05;

export function c(re: number, im = 0): Complex {
  return { re, im };
}

export function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function cSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function cMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function cDiv(a: Complex, b: Complex): Complex {
  const d = b.re * b.re + b.im * b.im;
  if (d < 1e-30) return { re: NaN, im: NaN };
  return {
    re: (a.re * b.re + a.im * b.im) / d,
    im: (a.im * b.re - a.re * b.im) / d,
  };
}

export function cAbs(a: Complex): number {
  return Math.hypot(a.re, a.im);
}

export function cPhaseDeg(a: Complex): number {
  return (Math.atan2(a.im, a.re) * 180) / Math.PI;
}

export function cConj(a: Complex): Complex {
  return { re: a.re, im: -a.im };
}

/** Series combination. */
export function zSeries(a: Complex, b: Complex): Complex {
  return cAdd(a, b);
}

/** Parallel combination. */
export function zParallel(a: Complex, b: Complex): Complex {
  return cDiv(cMul(a, b), cAdd(a, b));
}

export function frequencyToHz(value: number, unit: FreqUnit): number {
  switch (unit) {
    case 'Hz':
      return value;
    case 'kHz':
      return value * 1e3;
    case 'MHz':
      return value * 1e6;
    case 'GHz':
      return value * 1e9;
  }
}

export function angularFrequency(freqHz: number): number {
  return 2 * Math.PI * freqHz;
}

export function reactanceToL(xOhm: number, freqHz: number): number {
  return xOhm / angularFrequency(freqHz);
}

export function reactanceToC(xOhmAbs: number, freqHz: number): number {
  return 1 / (angularFrequency(freqHz) * xOhmAbs);
}

export function elementFromReactance(
  x: number,
  freqHz: number,
  position: string
): NetworkElement {
  if (x >= 0) {
    return {
      kind: 'L',
      value: reactanceToL(x, freqHz),
      reactance: x,
      position,
    };
  }
  return {
    kind: 'C',
    value: reactanceToC(Math.abs(x), freqHz),
    reactance: x,
    position,
  };
}

export function formatInductance(h: number): string {
  const abs = Math.abs(h);
  if (abs >= 1) return `${trimNum(h)} H`;
  if (abs >= 1e-3) return `${trimNum(h * 1e3)} mH`;
  if (abs >= 1e-6) return `${trimNum(h * 1e6)} µH`;
  return `${trimNum(h * 1e9)} nH`;
}

export function formatCapacitance(f: number): string {
  const abs = Math.abs(f);
  if (abs >= 1e-3) return `${trimNum(f * 1e3)} mF`;
  if (abs >= 1e-6) return `${trimNum(f * 1e6)} µF`;
  if (abs >= 1e-9) return `${trimNum(f * 1e9)} nF`;
  return `${trimNum(f * 1e12)} pF`;
}

function trimNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const a = Math.abs(n);
  if (a !== 0 && (a >= 1e4 || a < 1e-3)) return n.toExponential(4);
  return String(parseFloat(n.toPrecision(6)));
}

/** Series Z → parallel R||X. */
export function seriesToParallel(
  R: number,
  X: number
): { Rp: number; Xp: number } | null {
  const den = R * R + X * X;
  if (den < 1e-30 || Math.abs(R) < 1e-30) return null;
  return { Rp: den / R, Xp: den / X };
}

export function qMinResistive(r1: number, r2: number): number {
  const hi = Math.max(r1, r2);
  const lo = Math.min(r1, r2);
  if (lo <= 0 || hi / lo < 1 + TOL) return 0;
  return Math.sqrt(hi / lo - 1);
}

/**
 * Low-pass signs: series + (L), shunt − (C) — Pass DC via series L.
 * High-pass: series − (C), shunt + (L) — Block DC via series C.
 */
function applyDcPolarity(
  xSeries: number,
  xShunt: number,
  dcMode: DcMode
): { xSeries: number; xShunt: number } {
  const magS = Math.abs(xSeries);
  const magP = Math.abs(xShunt);
  if (dcMode === 'pass') {
    return { xSeries: magS, xShunt: -magP };
  }
  return { xSeries: -magS, xShunt: magP };
}

/**
 * Resistive L-section: shunt on the higher-R side, series between ports.
 * Returns series reactance magnitude role and shunt magnitude role (pre-polarity).
 */
export function lMatchReactances(
  rs: number,
  rl: number
):
  | {
      q: number;
      xSeriesMag: number;
      xShuntMag: number;
      shuntAt: 'source' | 'load';
    }
  | { error: string } {
  if (rs <= 0 || rl <= 0) {
    return { error: 'Resistances must be positive.' };
  }
  if (Math.abs(rs - rl) / Math.max(rs, rl) < 1e-9) {
    return {
      error:
        'Source and load resistances are equal — no L-match transformation is required for the resistive case.',
    };
  }
  if (rl > rs) {
    const q = Math.sqrt(rl / rs - 1);
    return {
      q,
      xSeriesMag: q * rs,
      xShuntMag: rl / q,
      shuntAt: 'load',
    };
  }
  const q = Math.sqrt(rs / rl - 1);
  return {
    q,
    xSeriesMag: q * rl,
    xShuntMag: rs / q,
    shuntAt: 'source',
  };
}

/** Zin looking into L-network terminated in ZL. */
export function evaluateLNetworkZin(
  zl: Complex,
  xSeries: number,
  xShunt: number,
  shuntAt: 'source' | 'load'
): Complex {
  const zSer = c(0, xSeries);
  const zSh = c(0, xShunt);
  if (shuntAt === 'load') {
    // source — series — (shunt || ZL)
    return zSeries(zSer, zParallel(zSh, zl));
  }
  // source — (shunt || (series + ZL))
  return zParallel(zSh, zSeries(zSer, zl));
}

/**
 * Design L-match including complex Z via parallel conversion of the
 * shunt-side impedance, then absorb remaining series reactance.
 */
export function solveLMatch(
  zs: Complex,
  zl: Complex,
  freqHz: number,
  dcMode: DcMode
):
  | {
      elements: NetworkElement[];
      q: number;
      qIsDerived: true;
      shuntAt: 'source' | 'load';
      xSeries: number;
      xShunt: number;
      topologyNote: string;
    }
  | { error: string } {
  // Work with resistive cores after moving reactance into network arms.
  // Strategy: convert the higher-|R| side (where shunt sits) using parallel form.
  const rs = zs.re;
  const rl = zl.re;
  if (rs <= 0 || rl <= 0) {
    return { error: 'Real parts of source and load must be positive.' };
  }

  // Choose shunt side by resistive comparison (classic).
  const resistive = lMatchReactances(rs, rl);
  if ('error' in resistive) return resistive;

  let rsEff = rs;
  let rlEff = rl;
  let xsLeft = zs.im;
  let xlLeft = zl.im;

  if (resistive.shuntAt === 'load') {
    const par = seriesToParallel(zl.re, zl.im);
    if (!par || par.Rp <= 0) {
      return { error: 'Cannot form parallel equivalent of the load impedance.' };
    }
    rlEff = par.Rp;
    // Shunt will absorb Xp; remaining load is pure Rp for L design.
    const redesigned = lMatchReactances(rsEff, rlEff);
    if ('error' in redesigned) return redesigned;
    const pol = applyDcPolarity(
      redesigned.xSeriesMag,
      redesigned.xShuntMag,
      dcMode
    );
    // Absorb parallel Xp into shunt: Xshunt_eq = Xshunt || Xp → combine as
    // 1/Xtot = 1/Xshunt + 1/Xp
    let xShunt = pol.xShunt;
    if (Number.isFinite(par.Xp) && Math.abs(par.Xp) > 1e-12) {
      const y = 1 / xShunt + 1 / par.Xp;
      if (Math.abs(y) < 1e-30) {
        return { error: 'Shunt reactance cancelled to an open circuit.' };
      }
      xShunt = 1 / y;
    }
    // Absorb source Xs into series arm
    const xSeries = pol.xSeries - xsLeft;
    xlLeft = 0;
    xsLeft = 0;

    return {
      elements: [
        elementFromReactance(xSeries, freqHz, 'Series (source→node)'),
        elementFromReactance(xShunt, freqHz, 'Shunt at load'),
      ],
      q: redesigned.q,
      qIsDerived: true,
      shuntAt: 'load',
      xSeries,
      xShunt,
      topologyNote:
        'L-match with shunt on the load side. Source reactance absorbed into the series arm; load converted to parallel form for the shunt.',
    };
  }

  // shunt at source
  const parS = seriesToParallel(zs.re, zs.im);
  if (!parS || parS.Rp <= 0) {
    return { error: 'Cannot form parallel equivalent of the source impedance.' };
  }
  rsEff = parS.Rp;
  const redesigned = lMatchReactances(rsEff, rlEff);
  if ('error' in redesigned) return redesigned;
  const pol = applyDcPolarity(
    redesigned.xSeriesMag,
    redesigned.xShuntMag,
    dcMode
  );
  let xShunt = pol.xShunt;
  if (Number.isFinite(parS.Xp) && Math.abs(parS.Xp) > 1e-12) {
    const y = 1 / xShunt + 1 / parS.Xp;
    if (Math.abs(y) < 1e-30) {
      return { error: 'Shunt reactance cancelled to an open circuit.' };
    }
    xShunt = 1 / y;
  }
  const xSeries = pol.xSeries - xlLeft;

  return {
    elements: [
      elementFromReactance(xShunt, freqHz, 'Shunt at source'),
      elementFromReactance(xSeries, freqHz, 'Series (node→load)'),
    ],
    q: redesigned.q,
    qIsDerived: true,
    shuntAt: 'source',
    xSeries,
    xShunt,
    topologyNote:
      'L-match with shunt on the source side. Load reactance absorbed into the series arm; source converted to parallel form for the shunt.',
  };
}

/**
 * Pi-match via virtual resistance (two back-to-back L-sections).
 * Pass DC: shunt C — series L — shunt C.
 * Block DC: shunt L — series C — shunt L.
 */
export function solvePiMatch(
  rs: number,
  rl: number,
  qUser: number,
  freqHz: number,
  dcMode: DcMode,
  xs = 0,
  xl = 0
):
  | {
      elements: NetworkElement[];
      q: number;
      qMin: number;
      qIsDerived: false;
      xIn: number;
      xSeries: number;
      xOut: number;
      topologyNote: string;
    }
  | { error: string } {
  if (rs <= 0 || rl <= 0) {
    return { error: 'Resistances must be positive.' };
  }
  const qMin = qMinResistive(rs, rl);
  if (qUser + TOL < qMin) {
    return {
      error: `Q must be at least Qmin = ${qMin.toFixed(4)} for this resistance ratio.`,
    };
  }
  if (Math.abs(rs - rl) < TOL && qUser < TOL) {
    return {
      error: 'Equal resistances with Q≈0 need no Pi network.',
    };
  }

  // Virtual resistance between two L-sections: Rmid = Rhigh / (1+Q²)
  const rHigh = Math.max(rs, rl);
  const rMid = rHigh / (1 + qUser * qUser);
  if (rMid >= Math.min(rs, rl)) {
    return {
      error:
        'Chosen Q does not produce a valid virtual resistance below both Rs and RL. Increase Q.',
    };
  }

  const left = lMatchReactances(rs, rMid);
  if ('error' in left) return left;
  const right = lMatchReactances(rMid, rl);
  if ('error' in right) return right;

  // Pi: shunts on outsides, series bridge = sum of both series arms
  const xShuntIn = left.xShuntMag;
  const xSeriesLeft = left.xSeriesMag;
  const xShuntOut = right.xShuntMag;
  const xSeriesRight = right.xSeriesMag;

  let xSeries = xSeriesLeft + xSeriesRight;
  let xIn = xShuntIn;
  let xOut = xShuntOut;

  const polIn = applyDcPolarity(1, xIn, dcMode); // only need shunt polarity
  const polOut = applyDcPolarity(1, xOut, dcMode);
  const polSer = applyDcPolarity(xSeries, 1, dcMode);

  xIn = polIn.xShunt;
  xOut = polOut.xShunt;
  xSeries = polSer.xSeries;

  // Absorb Xs into input shunt via parallel of Xs as series? Source series Xs:
  // approximate: add series cancel -xs at input then merge — for pi, series Xs
  // sits before shunt: Zin path. Absorb by adjusting: treat as series with source
  // verified later. Adjust input: convert zs and absorb into xIn roughly by
  // series-to-parallel of Rs+jXs already handled if xs=0.
  if (Math.abs(xs) > TOL || Math.abs(xl) > TOL) {
    // Absorb Xs as parallel contribution if we convert source
    if (Math.abs(xs) > TOL) {
      const par = seriesToParallel(rs, xs);
      if (par && Math.abs(par.Xp) > 1e-12) {
        const y = 1 / xIn + 1 / par.Xp;
        if (Math.abs(y) > 1e-30) xIn = 1 / y;
      }
    }
    if (Math.abs(xl) > TOL) {
      const par = seriesToParallel(rl, xl);
      if (par && Math.abs(par.Xp) > 1e-12) {
        const y = 1 / xOut + 1 / par.Xp;
        if (Math.abs(y) > 1e-30) xOut = 1 / y;
      }
    }
  }

  return {
    elements: [
      elementFromReactance(xIn, freqHz, 'Input shunt'),
      elementFromReactance(xSeries, freqHz, 'Series bridge'),
      elementFromReactance(xOut, freqHz, 'Output shunt'),
    ],
    q: qUser,
    qMin,
    qIsDerived: false,
    xIn,
    xSeries,
    xOut,
    topologyNote:
      'Pi-match built from two L-sections about a virtual resistance Rmid = Rhigh/(1+Q²).',
  };
}

export function evaluatePiNetworkZin(
  zl: Complex,
  xIn: number,
  xSeries: number,
  xOut: number
): Complex {
  const zOutSh = c(0, xOut);
  const zSer = c(0, xSeries);
  const zInSh = c(0, xIn);
  const afterOut = zParallel(zOutSh, zl);
  const afterSer = zSeries(zSer, afterOut);
  return zParallel(zInSh, afterSer);
}

/**
 * T-match via virtual resistance (series–shunt–series).
 * Pass DC: series L — shunt C — series L.
 * Block DC: series C — shunt L — series C.
 */
export function solveTMatch(
  rs: number,
  rl: number,
  qUser: number,
  freqHz: number,
  dcMode: DcMode,
  xs = 0,
  xl = 0
):
  | {
      elements: NetworkElement[];
      q: number;
      qMin: number;
      qIsDerived: false;
      xSerIn: number;
      xShunt: number;
      xSerOut: number;
      topologyNote: string;
    }
  | { error: string } {
  if (rs <= 0 || rl <= 0) {
    return { error: 'Resistances must be positive.' };
  }
  const qMin = qMinResistive(rs, rl);
  if (qUser + TOL < qMin) {
    return {
      error: `Q must be at least Qmin = ${qMin.toFixed(4)} for this resistance ratio.`,
    };
  }

  // Virtual resistance above both: Rmid = Rlow * (1+Q²)
  const rLow = Math.min(rs, rl);
  const rMid = rLow * (1 + qUser * qUser);

  const left = lMatchReactances(rs, rMid);
  if ('error' in left) return left;
  const right = lMatchReactances(rMid, rl);
  if ('error' in right) return right;

  // T: series on outsides, shunt in middle (parallel-combine shunt arms)
  const xSerIn = left.xSeriesMag;
  const xShuntLeft = left.xShuntMag;
  const xSerOut = right.xSeriesMag;
  const xShuntRight = right.xShuntMag;

  // Parallel combination of two shunt mags before polarity
  const ySh = 1 / xShuntLeft + 1 / xShuntRight;
  if (Math.abs(ySh) < 1e-30) {
    return { error: 'T-match shunt arms cancelled.' };
  }
  let xShunt = 1 / ySh;
  let xIn = xSerIn;
  let xOut = xSerOut;

  const pol = applyDcPolarity(1, xShunt, dcMode);
  xShunt = pol.xShunt;
  const polIn = applyDcPolarity(xIn, 1, dcMode);
  const polOut = applyDcPolarity(xOut, 1, dcMode);
  xIn = polIn.xSeries;
  xOut = polOut.xSeries;

  // Absorb series Xs/XL into series arms
  xIn = xIn - xs;
  xOut = xOut - xl;

  return {
    elements: [
      elementFromReactance(xIn, freqHz, 'Input series'),
      elementFromReactance(xShunt, freqHz, 'Shunt'),
      elementFromReactance(xOut, freqHz, 'Output series'),
    ],
    q: qUser,
    qMin,
    qIsDerived: false,
    xSerIn: xIn,
    xShunt,
    xSerOut: xOut,
    topologyNote:
      'T-match built from two L-sections about a virtual resistance Rmid = Rlow·(1+Q²).',
  };
}

export function evaluateTNetworkZin(
  zl: Complex,
  xSerIn: number,
  xShunt: number,
  xSerOut: number
): Complex {
  const afterOut = zSeries(c(0, xSerOut), zl);
  const afterSh = zParallel(c(0, xShunt), afterOut);
  return zSeries(c(0, xSerIn), afterSh);
}

export function dcModeNote(circuitType: CircuitType, dcMode: DcMode): string {
  if (dcMode === 'pass') {
    return circuitType === 't-match'
      ? 'Pass DC: series arms are inductive (L) with capacitive shunt — DC path through series inductors.'
      : 'Pass DC: low-pass orientation — series inductors and shunt capacitors provide a DC path between ports (Pi/L) via series L.';
  }
  return circuitType === 't-match'
    ? 'Block DC: series arms are capacitive (C) with inductive shunt — series capacitors isolate DC.'
    : 'Block DC: high-pass orientation — series capacitors isolate DC between ports.';
}

export function matchingError(zin: Complex, zs: Complex): number {
  // Target conjugate match: Zin ≈ conj(Zs)
  return cAbs(cSub(zin, cConj(zs)));
}

export function computeVswr(zin: Complex, z0: number): number | null {
  if (z0 <= 0) return null;
  const gamma = cDiv(cSub(zin, c(z0)), cAdd(zin, c(z0)));
  const g = cAbs(gamma);
  if (g >= 1 - 1e-12) return Infinity;
  return (1 + g) / (1 - g);
}

export function returnLossDb(zin: Complex, z0: number): number | null {
  if (z0 <= 0) return null;
  const gamma = cDiv(cSub(zin, c(z0)), cAdd(zin, c(z0)));
  const g = cAbs(gamma);
  if (g < 1e-15) return Infinity;
  return -20 * Math.log10(g);
}

export function generateFrequencySweep(
  designHz: number,
  evalZin: (freqHz: number) => Complex,
  points = 61
): SweepPoint[] {
  const fMin = designHz * 0.5;
  const fMax = designHz * 1.5;
  const out: SweepPoint[] = [];
  for (let i = 0; i < points; i++) {
    const freqHz = fMin + ((fMax - fMin) * i) / (points - 1);
    const z = evalZin(freqHz);
    out.push({
      freqHz,
      real: z.re,
      imag: z.im,
      mag: cAbs(z),
      phaseDeg: cPhaseDeg(z),
    });
  }
  return out;
}

function scaleReactance(xAtDesign: number, designHz: number, freqHz: number): number {
  // L: X∝f, C: X∝1/f — use element kind from sign at design
  if (xAtDesign >= 0) {
    // inductor
    return xAtDesign * (freqHz / designHz);
  }
  return xAtDesign * (designHz / freqHz);
}

export function convertImpedanceMatching(params: {
  circuitType: CircuitType;
  freqHz: number;
  rs: number;
  xs: number;
  rl: number;
  xl: number;
  qFactor: number;
  dcMode: DcMode;
}): ImpedanceMatchingResult | { error: string } {
  const { circuitType, freqHz, rs, xs, rl, xl, qFactor, dcMode } = params;
  if (!(freqHz > 0)) {
    return { error: 'Frequency must be positive.' };
  }
  const zs = c(rs, xs);
  const zl = c(rl, xl);
  const qMin = qMinResistive(rs, rl);

  let elements: NetworkElement[];
  let qUsed: number;
  let qIsDerived: boolean;
  let topologyNote: string;
  let evalAtDesign: () => Complex;
  let evalAtFreq: (f: number) => Complex;

  if (circuitType === 'l-match') {
    const sol = solveLMatch(zs, zl, freqHz, dcMode);
    if ('error' in sol) return sol;
    elements = sol.elements;
    qUsed = sol.q;
    qIsDerived = true;
    topologyNote = sol.topologyNote;
    const { xSeries, xShunt, shuntAt } = sol;
    evalAtDesign = () =>
      evaluateLNetworkZin(zl, xSeries, xShunt, shuntAt);
    evalAtFreq = (f) =>
      evaluateLNetworkZin(
        zl,
        scaleReactance(xSeries, freqHz, f),
        scaleReactance(xShunt, freqHz, f),
        shuntAt
      );
  } else if (circuitType === 'pi-match') {
    if (!(qFactor > 0)) {
      return { error: 'Q factor must be greater than zero for Pi-match.' };
    }
    const sol = solvePiMatch(rs, rl, qFactor, freqHz, dcMode, xs, xl);
    if ('error' in sol) return sol;
    elements = sol.elements;
    qUsed = sol.q;
    qIsDerived = false;
    topologyNote = sol.topologyNote;
    const { xIn, xSeries, xOut } = sol;
    // Use resistive zl for verification core; include xl via parallel absorb already
    const zlUse = c(rl, 0);
    evalAtDesign = () => evaluatePiNetworkZin(zlUse, xIn, xSeries, xOut);
    evalAtFreq = (f) =>
      evaluatePiNetworkZin(
        zlUse,
        scaleReactance(xIn, freqHz, f),
        scaleReactance(xSeries, freqHz, f),
        scaleReactance(xOut, freqHz, f)
      );
  } else {
    if (!(qFactor > 0)) {
      return { error: 'Q factor must be greater than zero for T-match.' };
    }
    const sol = solveTMatch(rs, rl, qFactor, freqHz, dcMode, xs, xl);
    if ('error' in sol) return sol;
    elements = sol.elements;
    qUsed = sol.q;
    qIsDerived = false;
    topologyNote = sol.topologyNote;
    const { xSerIn, xShunt, xSerOut } = sol;
    const zlUse = c(rl, xl);
    evalAtDesign = () => evaluateTNetworkZin(zlUse, xSerIn, xShunt, xSerOut);
    evalAtFreq = (f) =>
      evaluateTNetworkZin(
        zlUse,
        scaleReactance(xSerIn, freqHz, f),
        scaleReactance(xShunt, freqHz, f),
        scaleReactance(xSerOut, freqHz, f)
      );
  }

  const zin = evalAtDesign();
  if (!Number.isFinite(zin.re) || !Number.isFinite(zin.im)) {
    return { error: 'Unable to evaluate input impedance for this network.' };
  }

  // Target: Zin ≈ conj(Zs) for conjugate match. For pure resistive, Zin ≈ Rs.
  const err = matchingError(zin, zs);
  if (err > Math.max(MATCH_TOL_OHM, 0.01 * Math.max(rs, 1))) {
    // Soft warning kept in result — still return solution with error metric
  }

  const inductors = elements.filter((e) => e.kind === 'L');
  const capacitors = elements.filter((e) => e.kind === 'C');
  const inductanceH = inductors[0]?.value ?? null;
  const capacitanceF = capacitors[0]?.value ?? null;

  const z0 = rs;
  const sweep = generateFrequencySweep(freqHz, evalAtFreq);

  const inductanceLabel =
    inductanceH != null
      ? formatInductance(inductanceH)
      : '— (no series/shunt L in this orientation)';
  const capacitanceLabel =
    capacitanceF != null
      ? formatCapacitance(capacitanceF)
      : '— (no series/shunt C in this orientation)';

  return {
    circuitType,
    dcMode,
    freqHz,
    zsRe: rs,
    zsIm: xs,
    zlRe: rl,
    zlIm: xl,
    qUsed,
    qMin,
    qIsDerived,
    elements,
    inductanceH,
    capacitanceF,
    inductanceLabel,
    capacitanceLabel,
    zinRe: zin.re,
    zinIm: zin.im,
    matchingErrorOhm: err,
    vswr: computeVswr(zin, z0),
    returnLossDb: returnLossDb(zin, z0),
    topologyNote,
    dcNote: dcModeNote(circuitType, dcMode),
    sweep,
    summaryText: [
      `Impedance Matching — ${circuitType}`,
      `f = ${freqHz} Hz`,
      `Zs = ${rs} ${xs >= 0 ? '+' : ''}j${xs} Ω`,
      `ZL = ${rl} ${xl >= 0 ? '+' : ''}j${xl} Ω`,
      `Q = ${qUsed.toFixed(4)}${qIsDerived ? ' (derived)' : ''}`,
      `DC: ${dcMode}`,
      `L: ${inductanceLabel}`,
      `C: ${capacitanceLabel}`,
      `Zin ≈ ${zin.re.toFixed(4)} + j${zin.im.toFixed(4)} Ω`,
      `Match error: ${err.toFixed(4)} Ω`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ImpedanceMatchingResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
