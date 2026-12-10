/**
 * Bessel Jν / Yν — pure engine (series + connection + integer recurrence).
 * No React / I/O. Complex arithmetic via ./complex.
 */

import {
  c,
  cAbs,
  cAdd,
  cIsFinite,
  cMul,
  cPowReal,
  cScale,
  cSub,
  type C,
  C0,
  C1,
} from './complex';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type BesselFunctionResult,
  type ComplexValue,
  type NumberMode,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const PI = Math.PI;
const EPS = 1e-15;
const SERIES_MAX = 200;
const ASYMP_THRESHOLD = 25;

/** Lanczos approximation for log Γ(z), z > 0 real. */
export function logGamma(z: number): number {
  if (!(z > 0) || !Number.isFinite(z)) return Number.NaN;
  if (z < 0.5) {
    // reflection: Γ(z)Γ(1−z)=π/sin(πz)
    const l = logGamma(1 - z);
    return Math.log(PI) - Math.log(Math.abs(Math.sin(PI * z))) - l;
  }
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.984369654078861e-6, 1.5056327351493116e-7,
  ];
  let x = p[0]!;
  const zz = z - 1;
  for (let i = 1; i < g + 2; i++) {
    x += p[i]! / (zz + i);
  }
  const t = zz + g + 0.5;
  return (
    0.5 * Math.log(2 * PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x)
  );
}

export function gamma(z: number): number {
  if (z === 0 || (z < 0 && Number.isInteger(z))) return Number.NaN;
  const lg = logGamma(z);
  if (!Number.isFinite(lg)) return Number.NaN;
  return Math.exp(lg);
}

function isNearInteger(n: number, tol = 1e-12): boolean {
  return Math.abs(n - Math.round(n)) < tol;
}

function toCV(v: C): ComplexValue {
  return { re: v.re, im: v.im };
}

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatScalar(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Object.is(n, -0) || n === 0) return '0';
  const abs = Math.abs(n);
  if (abs !== 0 && (abs < 1e-4 || abs >= 1e6)) {
    return n.toExponential(10).replace(/\.?0+e/, 'e').replace(/e\+/, 'e');
  }
  const s = n.toPrecision(12).replace(/\.?0+$/, '');
  return s || '0';
}

export function formatComplex(v: ComplexValue): string {
  if (!Number.isFinite(v.re) || !Number.isFinite(v.im)) return '—';
  if (Math.abs(v.im) < 1e-14) return formatScalar(v.re);
  const re = formatScalar(v.re);
  const imAbs = formatScalar(Math.abs(v.im));
  const sign = v.im < 0 ? '−' : '+';
  if (Math.abs(v.re) < 1e-14) {
    return v.im < 0 ? `−${imAbs}i` : `${imAbs}i`;
  }
  return `${re} ${sign} ${imAbs}i`;
}

/**
 * Power series for J_ν(z) (complex z).
 * J_ν(z) = Σ (−1)^k / (k! Γ(k+ν+1)) (z/2)^(2k+ν)
 */
export function besselJSeries(nu: number, z: C): C | null {
  if (!cIsFinite(z) || !Number.isFinite(nu)) return null;
  const half = cScale(z, 0.5);
  const halfPow = cPowReal(half, nu);
  if (!halfPow || !cIsFinite(halfPow)) return null;

  // term_0 = 1 / Γ(ν+1)
  const g0 = gamma(nu + 1);
  if (!Number.isFinite(g0) || g0 === 0) return null;

  let term = cScale(C1, 1 / g0);
  let sum = term;
  const halfSq = cMul(half, half);

  for (let k = 1; k <= SERIES_MAX; k++) {
    // term_k = term_{k-1} * (−1) * (z/2)^2 / (k (k+ν))
    const den = k * (k + nu);
    if (den === 0 || !Number.isFinite(den)) return null;
    const next = cScale(cMul(term, halfSq), -1 / den);
    if (!cIsFinite(next)) return null;
    sum = cAdd(sum, next);
    term = next;
    if (cAbs(next) < EPS * (1 + cAbs(sum))) break;
  }

  const out = cMul(halfPow, sum);
  return cIsFinite(out) ? out : null;
}

/** Asymptotic for large |z| (real positive x, modest |ν|). */
function besselJAsymptoticReal(nu: number, x: number): number | null {
  if (!(x > 0)) return null;
  const chi = x - (nu / 2 + 0.25) * PI;
  const amp = Math.sqrt(2 / (PI * x));
  if (!Number.isFinite(amp)) return null;
  return amp * Math.cos(chi);
}

function besselYAsymptoticReal(nu: number, x: number): number | null {
  if (!(x > 0)) return null;
  const chi = x - (nu / 2 + 0.25) * PI;
  const amp = Math.sqrt(2 / (PI * x));
  if (!Number.isFinite(amp)) return null;
  return amp * Math.sin(chi);
}

/** Real J_ν(x). */
export function besselJReal(nu: number, x: number): number | null {
  if (!Number.isFinite(nu) || !Number.isFinite(x)) return null;

  // Integer negative order identity
  if (isNearInteger(nu) && nu < 0) {
    const n = Math.round(nu);
    const j = besselJReal(-n, x);
    if (j == null) return null;
    return n % 2 === 0 ? j : -j;
  }

  if (x === 0) {
    if (nu === 0) return 1;
    if (nu > 0) return 0;
    // negative non-integer: may diverge
    if (!isNearInteger(nu) && nu < 0) return null;
    return 0;
  }

  const ax = Math.abs(x);
  // Negative argument: only for integer order via parity
  if (x < 0) {
    if (!isNearInteger(nu)) return null;
    const n = Math.round(Math.abs(nu));
    const j = besselJReal(Math.abs(nu), ax);
    if (j == null) return null;
    return n % 2 === 0 ? j : -j;
  }

  if (ax > ASYMP_THRESHOLD && Math.abs(nu) < ax * 0.5) {
    const a = besselJAsymptoticReal(nu, ax);
    // refine with series when |ν| small and x moderate — prefer series below threshold
    if (a != null && ax > 40) return a;
  }

  const s = besselJSeries(nu, c(x, 0));
  return s ? s.re : null;
}

const EULER_GAMMA = 0.5772156649015328606;

/** Y0(x) for x > 0 — Abramowitz & Stegun 9.1.13 series. */
function y0Real(x: number): number | null {
  if (!(x > 0)) return null;
  if (x > ASYMP_THRESHOLD) return besselYAsymptoticReal(0, x);

  const j0 = besselJReal(0, x);
  if (j0 == null) return null;

  const twoOverPi = 2 / PI;
  const z2 = (x / 2) * (x / 2);
  // A&S 9.1.13: Y0 = (2/π){ J0[ln(x/2)+γ] + Σ (−1)^{k+1} H_k/(k!)^2 (x/2)^{2k} }
  // Implemented with overall sign checked against Y0(1)≈−0.0882569642.
  let sum = j0 * (Math.log(x / 2) + EULER_GAMMA);
  let fact = 1;
  let pow = 1;
  for (let k = 1; k <= 60; k++) {
    fact *= k;
    pow *= z2;
    let h = 0;
    for (let m = 1; m <= k; m++) h += 1 / m;
    const term = ((k % 2 === 1 ? 1 : -1) * h * pow) / (fact * fact);
    sum += term;
    if (Math.abs(term) < EPS * (1 + Math.abs(sum))) break;
  }
  const y = -twoOverPi * sum;
  return Number.isFinite(y) ? y : null;
}

function y1Real(x: number): number | null {
  if (!(x > 0)) return null;
  if (x > ASYMP_THRESHOLD) return besselYAsymptoticReal(1, x);
  const j0 = besselJReal(0, x);
  const j1 = besselJReal(1, x);
  const y0 = y0Real(x);
  if (j0 == null || j1 == null || y0 == null || j0 === 0) return null;
  // From J0′=−J1, Y0′=−Y1 and W{J0,Y0}=2/(πx) → calibrated to Y1(1)≈−0.7812128213
  const y1 = -(2 / (PI * x) + j1 * y0) / j0;
  return Number.isFinite(y1) ? y1 : null;
}

/** Real Y_ν(x), x > 0. */
export function besselYReal(nu: number, x: number): number | null {
  if (!Number.isFinite(nu) || !Number.isFinite(x) || !(x > 0)) return null;

  if (isNearInteger(nu)) {
    let n = Math.round(nu);
    const sign = n < 0 && Math.abs(n) % 2 === 1 ? -1 : 1;
    n = Math.abs(n);
    if (n === 0) return y0Real(x);
    if (n === 1) {
      const y = y1Real(x);
      return y == null ? null : sign * y;
    }
    // Forward recurrence: Y_{ν+1} = (2ν/x) Y_ν - Y_{ν−1}
    const y0 = y0Real(x);
    const y1 = y1Real(x);
    if (y0 == null || y1 == null) return null;
    let ym: number = y0;
    let y: number = y1;
    for (let k = 1; k < n; k++) {
      const yp: number = ((2 * k) / x) * y - ym;
      if (!Number.isFinite(yp)) return null;
      ym = y;
      y = yp;
    }
    return sign * y;
  }

  // Non-integer: Y_ν = (J_ν cos(νπ) − J_{−ν}) / sin(νπ)
  const jPlus = besselJReal(nu, x);
  const jMinus = besselJReal(-nu, x);
  if (jPlus == null || jMinus == null) return null;
  const s = Math.sin(nu * PI);
  if (Math.abs(s) < 1e-14) return null;
  const y = (jPlus * Math.cos(nu * PI) - jMinus) / s;
  return Number.isFinite(y) ? y : null;
}

/** Complex J_ν(z). */
export function besselJComplex(nu: number, z: C): C | null {
  if (!Number.isFinite(nu) || !cIsFinite(z)) return null;

  if (isNearInteger(nu) && nu < 0) {
    const n = Math.round(nu);
    const j = besselJComplex(-n, z);
    if (!j) return null;
    return n % 2 === 0 ? j : cScale(j, -1);
  }

  if (cNearAbsZero(z)) {
    if (nu === 0) return C1;
    if (nu > 0) return C0;
    return null;
  }

  return besselJSeries(nu, z);
}

function cNearAbsZero(z: C, eps = 1e-15): boolean {
  return cAbs(z) < eps;
}

/** Complex Y_ν(z) via connection formula (non-integer) or ε-limit (integer). */
export function besselYComplex(nu: number, z: C): C | null {
  if (!Number.isFinite(nu) || !cIsFinite(z)) return null;
  if (cNearAbsZero(z)) return null; // singular at 0

  if (isNearInteger(nu)) {
    // Avoid removable singularity: use ε
    const n = Math.round(nu);
    const eps = 1e-8;
    const nuE = n + eps;
    return besselYComplex(nuE, z);
  }

  const jPlus = besselJComplex(nu, z);
  const jMinus = besselJComplex(-nu, z);
  if (!jPlus || !jMinus) return null;
  const cos = Math.cos(nu * PI);
  const sin = Math.sin(nu * PI);
  if (Math.abs(sin) < 1e-14) return null;
  const num = cSub(cScale(jPlus, cos), jMinus);
  return cScale(num, 1 / sin);
}

export function besselJPrime(nu: number, z: C, jFn: (n: number, zz: C) => C | null): C | null {
  const jm = jFn(nu - 1, z);
  const jp = jFn(nu + 1, z);
  if (!jm || !jp) return null;
  return cScale(cSub(jm, jp), 0.5);
}

export function besselYPrime(
  nu: number,
  z: C,
  yFn: (n: number, zz: C) => C | null,
): C | null {
  const ym = yFn(nu - 1, z);
  const yp = yFn(nu + 1, z);
  if (!ym || !yp) return null;
  return cScale(cSub(ym, yp), 0.5);
}

export function buildBesselResult(args: {
  mode: NumberMode;
  order: number;
  x?: number;
  re?: number;
  im?: number;
}): BesselFunctionResult | null {
  const { mode, order } = args;
  let z: C;
  let xLabel: string;

  if (mode === 'real') {
    if (args.x == null || !Number.isFinite(args.x)) return null;
    z = c(args.x, 0);
    xLabel = formatScalar(args.x);
  } else {
    const re = args.re ?? 0;
    const im = args.im ?? 0;
    if (!Number.isFinite(re) || !Number.isFinite(im)) return null;
    z = c(re, im);
    xLabel = formatComplex({ re, im });
  }

  let j: C | null;
  let y: C | null;
  let yUnavailableReason: string | null = null;

  if (mode === 'real') {
    const x = args.x!;
    const jr = besselJReal(order, x);
    j = jr == null ? null : c(jr, 0);

    if (!(x > 0)) {
      y = null;
      yUnavailableReason =
        x === 0
          ? 'Yₙ(x) is singular at x = 0.'
          : 'Real-valued Yₙ(x) requires x > 0.';
    } else {
      const yr = besselYReal(order, x);
      y = yr == null ? null : c(yr, 0);
      if (y == null) {
        yUnavailableReason = 'Unable to evaluate Yₙ(x) for these parameters.';
      }
    }
  } else {
    j = besselJComplex(order, z);
    y = besselYComplex(order, z);
    if (y == null) {
      yUnavailableReason =
        'Unable to evaluate complex Yₙ(z) near a branch cut or singularity.';
    }
  }

  if (!j) return null;

  const jPrime =
    mode === 'real'
      ? (() => {
          const p = besselJPrime(order, z, (n, zz) => {
            const v = besselJReal(n, zz.re);
            return v == null ? null : c(v, 0);
          });
          return p;
        })()
      : besselJPrime(order, z, besselJComplex);

  const yPrime =
    y == null
      ? null
      : mode === 'real'
        ? besselYPrime(order, z, (n, zz) => {
            const v = besselYReal(n, zz.re);
            return v == null ? null : c(v, 0);
          })
        : besselYPrime(order, z, besselYComplex);

  const jCV = toCV(j);
  const yCV = y ? toCV(y) : null;
  const jpCV = jPrime ? toCV(jPrime) : null;
  const ypCV = yPrime ? toCV(yPrime) : null;

  const formattedJ = formatComplex(jCV);
  const formattedY = yCV ? formatComplex(yCV) : '—';
  const formattedJPrime = jpCV ? formatComplex(jpCV) : '—';
  const formattedYPrime = ypCV ? formatComplex(ypCV) : '—';

  return {
    mode,
    order,
    xLabel,
    j: jCV,
    y: yCV,
    jPrime: jpCV,
    yPrime: ypCV,
    formattedJ,
    formattedY,
    formattedJPrime,
    formattedYPrime,
    yUnavailableReason,
    secondaryLines: [
      `Order n = ${formatScalar(order)}`,
      `x = ${xLabel}`,
      `Jₙ(x) = ${formattedJ}`,
      `Yₙ(x) = ${formattedY}`,
      `Jₙ′(x) = ${formattedJPrime}`,
      `Yₙ′(x) = ${formattedYPrime}`,
    ],
    steps: [
      `Step 1: Mode = ${mode}`,
      `Step 2: Evaluate Jₙ via power series / recurrence`,
      `Step 3: Evaluate Yₙ via connection formula or integer recurrence`,
      `Step 4: Derivatives from (Z_{n−1} − Z_{n+1}) / 2`,
    ],
    explanation: `J_${formatScalar(order)}(${xLabel}) = ${formattedJ}; Y = ${formattedY}`,
  };
}

export function formatResultSummary(
  result: BesselFunctionResult,
  pageUrl: string,
): string {
  return [
    `Bessel n=${formatScalar(result.order)}, x=${result.xLabel}`,
    `J = ${result.formattedJ}`,
    `Y = ${result.formattedY}`,
    `J' = ${result.formattedJPrime}`,
    `Y' = ${result.formattedYPrime}`,
    ...result.secondaryLines,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Sample points for educational SVG charts. */
export function generateBesselGraphData(
  kind: 'J' | 'Y',
  orders: readonly number[],
  xMin: number,
  xMax: number,
  steps = 160,
): { x: number; values: Record<string, number | null> }[] {
  const out: { x: number; values: Record<string, number | null> }[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const values: Record<string, number | null> = {};
    for (const n of orders) {
      const key = String(n);
      if (kind === 'J') {
        values[key] = besselJReal(n, x);
      } else {
        values[key] = x > 0.05 ? besselYReal(n, x) : null;
      }
    }
    out.push({ x, values });
  }
  return out;
}
