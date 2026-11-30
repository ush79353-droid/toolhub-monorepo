/**
 * Dilution Ratio Calculator — pure volume mixing math (additive approximation).
 */

import {
  type CalcMode,
  type DilutionChartRow,
  type DilutionRatioInput,
  type DilutionRatioResult,
  type RatioConvention,
  type VolumeUnit,
  CHART_RATIOS,
  VOLUME_UNIT_LABELS,
} from './types';

/** Liters per unit (exact SI / NIST where applicable). */
const TO_LITERS: Record<VolumeUnit, number> = {
  uL: 1e-6,
  mL: 0.001,
  L: 1,
  cm3: 0.001,
  'us-fl-oz': 0.0295735295625,
  'us-cup': 0.2365882365,
  'us-pint': 0.473176473,
  'us-quart': 0.946352946,
  'us-gal': 3.785411784,
  'imp-fl-oz': 0.0284130625,
  'imp-pint': 0.56826125,
  'imp-gal': 4.54609,
};

const MAX_VOLUME_L = 1e9;
const RATIO_EPS = 1e-12;

export function convertVolume(
  value: number,
  from: VolumeUnit,
  to: VolumeUnit,
): number {
  if (!Number.isFinite(value)) return NaN;
  return (value * TO_LITERS[from]) / TO_LITERS[to];
}

export function toLiters(value: number, unit: VolumeUnit): number {
  return convertVolume(value, unit, 'L');
}

export function fromLiters(liters: number, unit: VolumeUnit): number {
  return convertVolume(liters, 'L', unit);
}

export function parseDilutionRatio(text: string): {
  concentrateParts: number;
  otherParts: number;
} | null {
  const t = text.trim().replace(/\s+/g, '');
  const m = /^(-?\d+(?:\.\d+)?)\s*[:/]\s*(-?\d+(?:\.\d+)?)$/.exec(t);
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return { concentrateParts: a, otherParts: b };
}

export function validateDilutionRatio(
  concentrateParts: number,
  otherParts: number,
  convention: RatioConvention,
): string | null {
  if (!Number.isFinite(concentrateParts) || !Number.isFinite(otherParts)) {
    return 'Enter valid ratio parts.';
  }
  if (concentrateParts <= 0 || otherParts <= 0) {
    return 'Both ratio parts must be greater than zero.';
  }
  if (concentrateParts + otherParts <= 0) {
    return 'Total ratio parts must be greater than zero.';
  }
  if (
    convention === 'concentrate-to-final' &&
    concentrateParts > otherParts + RATIO_EPS
  ) {
    return 'For concentrate : final, concentrate parts cannot exceed final-solution parts.';
  }
  return null;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Farey / continued-fraction style rational approx with tolerance. */
export function simplifyDilutionRatio(
  a: number,
  b: number,
  maxDen = 10000,
): { a: number; b: number; label: string } {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
    return { a: NaN, b: NaN, label: '—' };
  }
  const scale = Math.max(a, b);
  const nearInt =
    Math.abs(a - Math.round(a)) < 1e-9 * scale &&
    Math.abs(b - Math.round(b)) < 1e-9 * scale;
  if (nearInt) {
    const ai = Math.round(a);
    const bi = Math.round(b);
    const g = gcdInt(ai, bi);
    return { a: ai / g, b: bi / g, label: `${ai / g}:${bi / g}` };
  }
  const target = a / b;
  let bestN = 1;
  let bestD = 1;
  let bestErr = Math.abs(target - 1);
  for (let d = 1; d <= maxDen; d++) {
    const n = Math.max(1, Math.round(target * d));
    const err = Math.abs(target - n / d);
    if (err < bestErr - 1e-15 || (Math.abs(err - bestErr) < 1e-15 && n + d < bestN + bestD)) {
      bestErr = err;
      bestN = n;
      bestD = d;
      if (err < 1e-10) break;
    }
  }
  const g = gcdInt(bestN, bestD);
  const sa = bestN / g;
  const sb = bestD / g;
  return { a: sa, b: sb, label: `${sa}:${sb}` };
}

export function convertRatioConvention(
  concentrateParts: number,
  otherParts: number,
  from: RatioConvention,
): { concentrateParts: number; otherParts: number; convention: RatioConvention } {
  if (from === 'concentrate-to-solvent') {
    return {
      concentrateParts,
      otherParts: concentrateParts + otherParts,
      convention: 'concentrate-to-final',
    };
  }
  return {
    concentrateParts,
    otherParts: otherParts - concentrateParts,
    convention: 'concentrate-to-solvent',
  };
}

export function concentrateFraction(
  concentrateParts: number,
  otherParts: number,
  convention: RatioConvention,
): number {
  if (convention === 'concentrate-to-solvent') {
    return concentrateParts / (concentrateParts + otherParts);
  }
  return concentrateParts / otherParts;
}

export function calculateConcentrateVolume(
  finalLiters: number,
  concentrateParts: number,
  otherParts: number,
  convention: RatioConvention,
): number {
  return finalLiters * concentrateFraction(concentrateParts, otherParts, convention);
}

export function calculateSolventVolume(
  finalLiters: number,
  concentrateLiters: number,
): number {
  return finalLiters - concentrateLiters;
}

export function calculateFinalVolumeFromConcentrate(
  concentrateLiters: number,
  concentrateParts: number,
  otherParts: number,
  convention: RatioConvention,
): number {
  const f = concentrateFraction(concentrateParts, otherParts, convention);
  if (f <= 0) return NaN;
  return concentrateLiters / f;
}

export function calculateFinalVolumeFromSolvent(
  solventLiters: number,
  concentrateParts: number,
  otherParts: number,
  convention: RatioConvention,
): number {
  const f = concentrateFraction(concentrateParts, otherParts, convention);
  const solventFrac = 1 - f;
  if (solventFrac <= 0) return NaN;
  return solventLiters / solventFrac;
}

export function calculateRatioFromVolumes(
  concentrateLiters: number,
  solventLiters: number,
): {
  concentrateToSolvent: { a: number; b: number; label: string };
  concentrateToFinal: { a: number; b: number; label: string };
} {
  const cs = simplifyDilutionRatio(concentrateLiters, solventLiters);
  const cf = simplifyDilutionRatio(
    concentrateLiters,
    concentrateLiters + solventLiters,
  );
  return {
    concentrateToSolvent: cs,
    concentrateToFinal: cf,
  };
}

export function calculateConcentratePercentage(
  concentrateLiters: number,
  finalLiters: number,
): number {
  if (finalLiters <= 0) return NaN;
  return (concentrateLiters / finalLiters) * 100;
}

export function calculateSolventPercentage(
  solventLiters: number,
  finalLiters: number,
): number {
  if (finalLiters <= 0) return NaN;
  return (solventLiters / finalLiters) * 100;
}

export function calculateDilutionFactor(
  finalLiters: number,
  concentrateLiters: number,
): number {
  if (concentrateLiters <= 0) return NaN;
  return finalLiters / concentrateLiters;
}

function formatVol(liters: number, unit: VolumeUnit, digits = 4): string {
  if (!Number.isFinite(liters)) return '—';
  const v = fromLiters(liters, unit);
  const abs = Math.abs(v);
  let d = digits;
  if (abs >= 1000) d = 2;
  else if (abs >= 100) d = 3;
  else if (abs < 0.01 && abs > 0) d = 6;
  const rounded = Number(v.toFixed(d));
  return `${rounded} ${VOLUME_UNIT_LABELS[unit]}`;
}

export function generateDilutionChart(
  finalLiters: number,
  unit: VolumeUnit,
  convention: RatioConvention,
): DilutionChartRow[] {
  if (!(finalLiters > 0) || !Number.isFinite(finalLiters)) return [];
  return CHART_RATIOS.map((ratio) => {
    const parsed = parseDilutionRatio(ratio)!;
    const vc = calculateConcentrateVolume(
      finalLiters,
      parsed.concentrateParts,
      parsed.otherParts,
      convention,
    );
    const vs = calculateSolventVolume(finalLiters, vc);
    return {
      ratio,
      concentrateDisplay: formatVol(vc, unit),
      solventDisplay: formatVol(vs, unit),
      concentrateLiters: vc,
      solventLiters: vs,
    };
  });
}

export function generateMixingInstructions(opts: {
  finalLiters: number;
  concentrateLiters: number;
  solventLiters: number;
  unit: VolumeUnit;
  concentrateParts: number;
  otherParts: number;
  convention: RatioConvention;
}): string[] {
  const { finalLiters, concentrateLiters, solventLiters, unit, concentrateParts, otherParts, convention } =
    opts;
  const convLabel =
    convention === 'concentrate-to-solvent'
      ? 'concentrate-to-solvent'
      : 'concentrate-to-final-solution';
  const ratio = `${concentrateParts}:${otherParts}`;
  return [
    `Prepare ${formatVol(finalLiters, unit)} of a ${ratio} ${convLabel} mixture.`,
    `Measure ${formatVol(concentrateLiters, unit)} concentrate.`,
    `Measure ${formatVol(solventLiters, unit)} water (or other solvent).`,
    'Follow the product manufacturer’s mixing instructions.',
    'Use a suitable container sized for the final volume.',
    'Mix according to product guidance.',
    'Label the prepared solution if appropriate.',
  ];
}

function parsePositive(
  raw: string,
  field: string,
): { value: number } | { error: string } {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return { error: `${field} is required.` };
  const n = Number(t);
  if (!Number.isFinite(n)) return { error: `${field} must be a valid number.` };
  if (n < 0) return { error: `${field} cannot be negative.` };
  if (n === 0) return { error: `${field} must be greater than zero.` };
  if (n > 1e15) return { error: `${field} is too large.` };
  return { value: n };
}

function parseNonNegOptional(
  raw: string,
): { value: number | null } | { error: string } {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return { value: null };
  const n = Number(t);
  if (!Number.isFinite(n)) return { error: 'Enter a valid number.' };
  if (n < 0) return { error: 'Volume cannot be negative.' };
  if (n > 1e15) return { error: 'Volume is too large.' };
  return { value: n };
}

export function resolveRatioParts(input: DilutionRatioInput): {
  concentrateParts: number;
  otherParts: number;
} | { error: string } {
  if (input.ratioPreset !== 'custom') {
    const parsed = parseDilutionRatio(input.ratioPreset);
    if (!parsed) return { error: 'Invalid ratio preset.' };
    return parsed;
  }
  const a = parsePositive(input.concentrateParts, 'Concentrate parts');
  if ('error' in a) return a;
  const b = parsePositive(input.otherParts, 'Other parts');
  if ('error' in b) return b;
  return { concentrateParts: a.value, otherParts: b.value };
}

export function calculateDilution(input: DilutionRatioInput): DilutionRatioResult | null {
  const unit = input.volumeUnit;
  const convention = input.convention;
  const mode = input.mode;
  const warnings: string[] = [
    'This calculator determines mixing quantities only. Always follow product label instructions and safety requirements. Never mix chemicals unless the manufacturer explicitly permits it.',
    'Additive volumes are an approximation for everyday mixing; some mixtures contract or expand.',
  ];

  let concentrateParts = 0;
  let otherParts = 0;
  let finalL = 0;
  let concentrateL = 0;
  let solventL = 0;
  const formulaSteps: string[] = [];

  if (mode !== 'from-volumes' && mode !== 'dilution-factor') {
    const parts = resolveRatioParts(input);
    if ('error' in parts) return null;
    const ratioErr = validateDilutionRatio(
      parts.concentrateParts,
      parts.otherParts,
      convention,
    );
    if (ratioErr) return null;
    concentrateParts = parts.concentrateParts;
    otherParts = parts.otherParts;
  }

  if (mode === 'from-final') {
    const fv = parsePositive(input.finalVolume, 'Final volume');
    if ('error' in fv) return null;
    finalL = toLiters(fv.value, unit);
    if (finalL > MAX_VOLUME_L) return null;
    concentrateL = calculateConcentrateVolume(
      finalL,
      concentrateParts,
      otherParts,
      convention,
    );
    solventL = calculateSolventVolume(finalL, concentrateL);
    formulaSteps.push(
      convention === 'concentrate-to-solvent'
        ? `Vc = Vf × a/(a+b) = ${formatVol(finalL, unit)} × ${concentrateParts}/(${concentrateParts}+${otherParts})`
        : `Vc = Vf × a/b = ${formatVol(finalL, unit)} × ${concentrateParts}/${otherParts}`,
      `Vs = Vf − Vc`,
    );
  } else if (mode === 'from-concentrate') {
    const cv = parsePositive(input.concentrateVolume, 'Concentrate volume');
    if ('error' in cv) return null;
    concentrateL = toLiters(cv.value, unit);
    finalL = calculateFinalVolumeFromConcentrate(
      concentrateL,
      concentrateParts,
      otherParts,
      convention,
    );
    if (!Number.isFinite(finalL) || finalL <= 0) return null;
    solventL = calculateSolventVolume(finalL, concentrateL);
    formulaSteps.push(
      convention === 'concentrate-to-solvent'
        ? `Vf = Vc × (a+b)/a`
        : `Vf = Vc × b/a`,
      `Vs = Vf − Vc`,
    );
  } else if (mode === 'from-solvent') {
    const sv = parsePositive(input.solventVolume, 'Solvent volume');
    if ('error' in sv) return null;
    solventL = toLiters(sv.value, unit);
    finalL = calculateFinalVolumeFromSolvent(
      solventL,
      concentrateParts,
      otherParts,
      convention,
    );
    if (!Number.isFinite(finalL) || finalL <= 0) return null;
    concentrateL = finalL - solventL;
    if (concentrateL <= 0) return null;
    formulaSteps.push(
      convention === 'concentrate-to-solvent'
        ? `Vf = Vs × (a+b)/b`
        : `Vf = Vs / (1 − a/b)`,
      `Vc = Vf − Vs`,
    );
  } else if (mode === 'from-volumes') {
    const cv = parsePositive(input.concentrateVolume, 'Concentrate volume');
    if ('error' in cv) return null;
    const sv = parsePositive(input.solventVolume, 'Solvent volume');
    if ('error' in sv) return null;
    concentrateL = toLiters(cv.value, unit);
    solventL = toLiters(sv.value, unit);
    finalL = concentrateL + solventL;
    if (finalL <= 0) return null;
    const ratios = calculateRatioFromVolumes(concentrateL, solventL);
    concentrateParts = ratios.concentrateToSolvent.a;
    otherParts =
      convention === 'concentrate-to-solvent'
        ? ratios.concentrateToSolvent.b
        : ratios.concentrateToFinal.b;
    if (convention === 'concentrate-to-final') {
      concentrateParts = ratios.concentrateToFinal.a;
    }
    formulaSteps.push(
      'Ratio from volumes: simplify Vc : Vs and Vc : Vf',
      `Vf = Vc + Vs`,
    );
  } else if (mode === 'dilution-factor') {
    const cv = parsePositive(input.concentrateVolume, 'Concentrate volume');
    if ('error' in cv) return null;
    const fv = parsePositive(input.finalVolume, 'Final volume');
    if ('error' in fv) return null;
    concentrateL = toLiters(cv.value, unit);
    finalL = toLiters(fv.value, unit);
    if (concentrateL >= finalL + RATIO_EPS) return null;
    solventL = finalL - concentrateL;
    const ratios = calculateRatioFromVolumes(concentrateL, solventL);
    if (convention === 'concentrate-to-solvent') {
      concentrateParts = ratios.concentrateToSolvent.a;
      otherParts = ratios.concentrateToSolvent.b;
    } else {
      concentrateParts = ratios.concentrateToFinal.a;
      otherParts = ratios.concentrateToFinal.b;
    }
    formulaSteps.push('DF = Vf / Vc', 'Vs = Vf − Vc');
  } else {
    return null;
  }

  if (
    ![finalL, concentrateL, solventL].every((x) => Number.isFinite(x)) ||
    finalL <= 0 ||
    concentrateL < 0 ||
    solventL < 0
  ) {
    return null;
  }

  const pc = calculateConcentratePercentage(concentrateL, finalL);
  const ps = calculateSolventPercentage(solventL, finalL);
  const df = calculateDilutionFactor(finalL, concentrateL);
  const cs = calculateRatioFromVolumes(concentrateL, solventL);
  const cfLabel = cs.concentrateToFinal.label;
  const csLabel = cs.concentrateToSolvent.label;

  const chartVol = parseNonNegOptional(input.chartFinalVolume);
  let chartFinalL = finalL;
  if (!('error' in chartVol) && chartVol.value != null && chartVol.value > 0) {
    chartFinalL = toLiters(chartVol.value, input.chartUnit);
  }

  const chart = generateDilutionChart(chartFinalL, input.chartUnit, convention);
  const mixingSteps = generateMixingInstructions({
    finalLiters: finalL,
    concentrateLiters: concentrateL,
    solventLiters: solventL,
    unit,
    concentrateParts,
    otherParts,
    convention,
  });

  const explanation =
    `Using ${convention === 'concentrate-to-solvent' ? 'concentrate : solvent' : 'concentrate : final'} ` +
    `${concentrateParts}:${otherParts}: ${formatVol(concentrateL, unit)} concentrate + ` +
    `${formatVol(solventL, unit)} solvent = ${formatVol(finalL, unit)} final` +
    ` (${pc.toFixed(2)}% / ${ps.toFixed(2)}%; DF ≈ ${df.toFixed(4)}).`;

  return {
    convention,
    mode,
    volumeUnit: unit,
    concentrateParts,
    otherParts,
    finalVolumeLiters: finalL,
    concentrateVolumeLiters: concentrateL,
    solventVolumeLiters: solventL,
    concentratePercentage: pc,
    solventPercentage: ps,
    dilutionFactor: df,
    concentrateToSolventRatio: csLabel,
    concentrateToFinalRatio: cfLabel,
    simplifiedConcentrateToSolvent: csLabel,
    chart,
    mixingSteps,
    explanation,
    warnings,
    formulaSteps,
  };
}

export function formatVolumeDisplay(
  liters: number,
  unit: VolumeUnit,
  digits = 4,
): string {
  return formatVol(liters, unit, digits);
}

export type { CalcMode, DilutionRatioInput, DilutionRatioResult, RatioConvention, VolumeUnit };
