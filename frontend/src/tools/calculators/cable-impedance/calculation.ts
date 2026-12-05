/**
 * Cable Impedance — pure engine (no React / HTTP / Mongo).
 * SI internally; geometry inputs accepted as mm (ratio dimensionless).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CableImpedanceResult,
  type CableType,
} from './types';

/** Vacuum permittivity (F/m). */
export const EPSILON_0 = 8.8541878128e-12;
/** Vacuum permeability (H/m). */
export const MU_0 = 1.25663706212e-6;
/** Speed of light (m/s). */
export const C_LIGHT = 299_792_458;

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

/** acosh(x) = ln(x + sqrt(x² − 1)), x ≥ 1 */
export function acosh(x: number): number {
  if (!(x >= 1) || !Number.isFinite(x)) return NaN;
  return Math.log(x + Math.sqrt(x * x - 1));
}

export function calculateCoaxialImpedance(
  outerInnerDiameter: number,
  innerDiameter: number,
  er: number
): number {
  if (!(outerInnerDiameter > innerDiameter) || !(innerDiameter > 0) || !(er > 0)) {
    return NaN;
  }
  const ratio = outerInnerDiameter / innerDiameter;
  return clean((60 / Math.sqrt(er)) * Math.log(ratio));
}

export function calculateTwistedPairImpedance(
  centerSpacing: number,
  conductorDiameter: number,
  er: number
): number {
  if (!(centerSpacing > conductorDiameter) || !(conductorDiameter > 0) || !(er > 0)) {
    return NaN;
  }
  const ratio = centerSpacing / conductorDiameter;
  const a = acosh(ratio);
  if (!Number.isFinite(a)) return NaN;
  return clean((120 / Math.sqrt(er)) * a);
}

export function calculateCoaxialCapacitance(
  outerInnerDiameter: number,
  innerDiameter: number,
  er: number
): number {
  // C' in F/m → convert to pF/m
  if (!(outerInnerDiameter > innerDiameter) || !(innerDiameter > 0) || !(er > 0)) {
    return NaN;
  }
  const ln = Math.log(outerInnerDiameter / innerDiameter);
  if (!(ln > 0)) return NaN;
  const cFm = (2 * Math.PI * EPSILON_0 * er) / ln;
  return clean(cFm * 1e12); // pF/m
}

export function calculateCoaxialInductance(
  outerInnerDiameter: number,
  innerDiameter: number
): number {
  // L' in H/m → μH/m
  if (!(outerInnerDiameter > innerDiameter) || !(innerDiameter > 0)) {
    return NaN;
  }
  const ln = Math.log(outerInnerDiameter / innerDiameter);
  if (!(ln > 0)) return NaN;
  const lHm = (MU_0 / (2 * Math.PI)) * ln;
  return clean(lHm * 1e6); // μH/m
}

/**
 * Idealized two-wire C′/L′ from Z0 and vp for twisted pair display consistency.
 * C′ = 1/(vp Z0), L′ = Z0/vp (homogeneous, nonmagnetic).
 */
export function calculateTwistedPairCapacitance(
  z0: number,
  er: number
): number {
  if (!(z0 > 0) || !(er > 0)) return NaN;
  const vp = calculatePropagationVelocity(er);
  const cFm = 1 / (vp * z0);
  return clean(cFm * 1e12);
}

export function calculateTwistedPairInductance(
  z0: number,
  er: number
): number {
  if (!(z0 > 0) || !(er > 0)) return NaN;
  const vp = calculatePropagationVelocity(er);
  const lHm = z0 / vp;
  return clean(lHm * 1e6);
}

export function calculatePropagationVelocity(er: number): number {
  if (!(er > 0)) return NaN;
  return clean(C_LIGHT / Math.sqrt(er));
}

/** Delay per meter in ns/m. */
export function calculatePropagationDelay(er: number): number {
  if (!(er > 0)) return NaN;
  const tdSm = Math.sqrt(er) / C_LIGHT; // s/m
  return clean(tdSm * 1e9); // ns/m
}

export function calculateTotalCableDelay(
  delayNsPerM: number,
  lengthM: number
): number {
  if (!(lengthM > 0) || !Number.isFinite(delayNsPerM)) return NaN;
  return clean(delayNsPerM * lengthM);
}

export function formatOhm(z: number): string {
  if (!Number.isFinite(z)) return '—';
  return `${Number(z.toPrecision(6))} Ω`;
}

export function formatPfPerM(c: number): string {
  if (!Number.isFinite(c)) return '—';
  return `${Number(c.toPrecision(6))} pF/m`;
}

export function formatUhPerM(l: number): string {
  if (!Number.isFinite(l)) return '—';
  return `${Number(l.toPrecision(6))} μH/m`;
}

export function formatNsPerM(d: number): string {
  if (!Number.isFinite(d)) return '—';
  return `${Number(d.toPrecision(6))} ns/m`;
}

export function generateCableImpedanceResult(opts: {
  cableType: CableType;
  conductorDiameterMm: number;
  shieldInnerDiameterMm: number;
  centerSpacingMm: number;
  er: number;
  cableLengthM: number | null;
}): CableImpedanceResult {
  const { cableType, er } = opts;
  let impedanceOhm: number;
  let capacitancePfPerM: number;
  let inductanceUhPerM: number;
  let formulaLabel: string;

  if (cableType === 'coaxial') {
    const D = opts.shieldInnerDiameterMm;
    const d = opts.conductorDiameterMm;
    impedanceOhm = calculateCoaxialImpedance(D, d, er);
    capacitancePfPerM = calculateCoaxialCapacitance(D, d, er);
    inductanceUhPerM = calculateCoaxialInductance(D, d);
    formulaLabel = 'Z₀ = (60/√εr) ln(D/d)';
  } else {
    const s = opts.centerSpacingMm;
    const d = opts.conductorDiameterMm;
    impedanceOhm = calculateTwistedPairImpedance(s, d, er);
    capacitancePfPerM = calculateTwistedPairCapacitance(impedanceOhm, er);
    inductanceUhPerM = calculateTwistedPairInductance(impedanceOhm, er);
    formulaLabel = 'Z₀ = (120/√εr) acosh(s/d) (idealized two-wire)';
  }

  const delayNsPerM = calculatePropagationDelay(er);
  const velocityMs = calculatePropagationVelocity(er);
  const totalDelayNs =
    opts.cableLengthM != null && opts.cableLengthM > 0
      ? calculateTotalCableDelay(delayNsPerM, opts.cableLengthM)
      : null;

  const cutoffLabel = 'Not applicable for this model';

  const explanation =
    cableType === 'coaxial'
      ? `Coaxial TEM: ${formulaLabel}. Geometry ratio D/d uses matching units.`
      : `Idealized homogeneous two-wire differential model: ${formulaLabel}. Not a universal commercial UTP model.`;

  const lines = [
    `Cable Impedance`,
    `Type: ${cableType}`,
    `Z₀: ${formatOhm(impedanceOhm)}`,
    `C′: ${formatPfPerM(capacitancePfPerM)}`,
    `L′: ${formatUhPerM(inductanceUhPerM)}`,
    `Delay: ${formatNsPerM(delayNsPerM)}`,
    `vp: ${velocityMs} m/s`,
    `Cutoff: ${cutoffLabel}`,
    `Formula: ${formulaLabel}`,
  ];
  if (totalDelayNs != null) {
    lines.push(`Total delay (${opts.cableLengthM} m): ${totalDelayNs} ns`);
  }

  return {
    cableType,
    impedanceOhm,
    capacitancePfPerM,
    inductanceUhPerM,
    delayNsPerM,
    velocityMs,
    totalDelayNs,
    cutoffLabel,
    formulaLabel,
    explanation,
    displayZ: formatOhm(impedanceOhm),
    displayC: formatPfPerM(capacitancePfPerM),
    displayL: formatUhPerM(inductanceUhPerM),
    displayDelay: formatNsPerM(delayNsPerM),
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CableImpedanceResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
