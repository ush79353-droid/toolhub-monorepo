/**
 * Depth of Field Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type DepthOfFieldResult,
  type LengthUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function unitToMm(value: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.id === unit);
  if (!row) return NaN;
  return clean(value * row.toMm);
}

export function mmToUnit(mm: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.id === unit);
  if (!row || !(row.toMm > 0)) return NaN;
  return clean(mm / row.toMm);
}

/** H = f²/(N·c) + f  (all mm). */
export function hyperfocalDistanceMm(
  focalMm: number,
  aperture: number,
  cocMm: number,
): number {
  if (!(focalMm > 0) || !(aperture > 0) || !(cocMm > 0)) return NaN;
  return clean((focalMm * focalMm) / (aperture * cocMm) + focalMm);
}

/** Dn = H·s / (H + (s − f)) */
export function nearLimitMm(
  hyperfocalMm: number,
  subjectMm: number,
  focalMm: number,
): number {
  if (!(hyperfocalMm > 0) || !(subjectMm > 0) || !(focalMm > 0)) return NaN;
  const den = hyperfocalMm + (subjectMm - focalMm);
  if (!(den > 0)) return NaN;
  return clean((hyperfocalMm * subjectMm) / den);
}

/**
 * Df = H·s / (H − (s − f)).
 * Returns null when the far limit is at infinity.
 */
/**
 * Returns finite far limit in mm, or `null` when the far limit is infinity.
 * When s ≥ H, treat far as Infinity (standard hyperfocal focusing rule).
 * Otherwise Df = H·s / (H − (s − f)); den ≤ 0 also yields Infinity.
 */
export function farLimitMm(
  hyperfocalMm: number,
  subjectMm: number,
  focalMm: number,
): number | null {
  if (!(hyperfocalMm > 0) || !(subjectMm > 0) || !(focalMm > 0)) {
    throw new Error('farLimitMm: invalid inputs');
  }
  if (subjectMm + 1e-9 >= hyperfocalMm) return null;
  const den = hyperfocalMm - (subjectMm - focalMm);
  if (!(den > 0)) return null;
  return clean((hyperfocalMm * subjectMm) / den);
}

export function formatDistanceMm(
  mm: number | null,
  unit: LengthUnit,
  isInfinity: boolean,
  digits = 4,
): string {
  if (isInfinity || mm == null) return 'Infinity';
  if (!Number.isFinite(mm)) return '—';
  const v = mmToUnit(mm, unit);
  if (!Number.isFinite(v)) return '—';
  return `${Number(v.toPrecision(digits))} ${unit}`;
}

export function buildDepthOfFieldResult(params: {
  cocMm: number;
  focalLengthMm: number;
  aperture: number;
  subjectDistanceMm: number;
  displayUnit: LengthUnit;
}): DepthOfFieldResult {
  const {
    cocMm,
    focalLengthMm,
    aperture,
    subjectDistanceMm,
    displayUnit,
  } = params;

  const H = hyperfocalDistanceMm(focalLengthMm, aperture, cocMm);
  const near = nearLimitMm(H, subjectDistanceMm, focalLengthMm);
  const far = farLimitMm(H, subjectDistanceMm, focalLengthMm);
  const farIsInfinity = far == null;
  const totalIsInfinity = farIsInfinity;
  const totalDofMm = farIsInfinity ? null : clean(far! - near);
  const frontDofMm = clean(subjectDistanceMm - near);
  const rearIsInfinity = farIsInfinity;
  const rearDofMm = farIsInfinity ? null : clean(far! - subjectDistanceMm);
  const atOrBeyondHyperfocal = subjectDistanceMm >= H - 1e-9;

  const explanation = farIsInfinity
    ? `Focused at ${formatDistanceMm(subjectDistanceMm, displayUnit, false)} with f/${aperture} and CoC ${cocMm} mm → near ${formatDistanceMm(near, displayUnit, false)}, far Infinity (DoF unbounded). Hyperfocal ${formatDistanceMm(H, displayUnit, false)}.`
    : `Focused at ${formatDistanceMm(subjectDistanceMm, displayUnit, false)} with f/${aperture} → near ${formatDistanceMm(near, displayUnit, false)}, far ${formatDistanceMm(far, displayUnit, false)}, total DoF ${formatDistanceMm(totalDofMm, displayUnit, false)}. Hyperfocal ${formatDistanceMm(H, displayUnit, false)}.`;

  const summaryText = [
    `f=${focalLengthMm} mm`,
    `N=${aperture}`,
    `c=${cocMm} mm`,
    `s=${formatDistanceMm(subjectDistanceMm, displayUnit, false)}`,
    `H=${formatDistanceMm(H, displayUnit, false)}`,
    `Dn=${formatDistanceMm(near, displayUnit, false)}`,
    `Df=${formatDistanceMm(far, displayUnit, farIsInfinity)}`,
  ].join(' · ');

  return {
    cocMm,
    focalLengthMm,
    aperture,
    subjectDistanceMm,
    hyperfocalMm: H,
    nearLimitMm: near,
    farLimitMm: far,
    farIsInfinity,
    totalDofMm,
    totalIsInfinity,
    frontDofMm,
    rearDofMm,
    rearIsInfinity,
    atOrBeyondHyperfocal,
    displayUnit,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: DepthOfFieldResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE };
