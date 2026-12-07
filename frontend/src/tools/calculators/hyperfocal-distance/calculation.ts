/**
 * Hyperfocal Distance Calculator — pure engine (no React / HTTP / Mongo).
 * Reuses thin-lens DoF primitives from depth-of-field.
 */

import {
  farLimitMm,
  formatDistanceMm as dofFormatDistanceMm,
  hyperfocalDistanceMm,
  mmToUnit as dofMmToUnit,
  nearLimitMm,
  unitToMm as dofUnitToMm,
} from '@/tools/calculators/depth-of-field/calculation';
import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  SENSOR_PRESETS,
  type HyperfocalResult,
  type LengthUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function unitToMm(value: number, unit: LengthUnit): number {
  return dofUnitToMm(value, unit);
}

export function mmToUnit(mm: number, unit: LengthUnit): number {
  return dofMmToUnit(mm, unit);
}

export { hyperfocalDistanceMm, nearLimitMm, farLimitMm };

export function formatDistanceMm(
  mm: number | null,
  unit: LengthUnit,
  isInfinity: boolean,
  digits = 4,
): string {
  return dofFormatDistanceMm(mm, unit, isInfinity, digits);
}

/** Zeiss-style CoC ≈ sensor diagonal / 1500 (mm). */
export function cocFromSensorMm(widthMm: number, heightMm: number): number {
  if (!(widthMm > 0) || !(heightMm > 0)) return NaN;
  const diagonal = Math.hypot(widthMm, heightMm);
  return clean(diagonal / 1500);
}

export function buildHyperfocalResult(params: {
  cocMm: number;
  focalLengthMm: number;
  aperture: number;
  /** When omitted / null, focus at H. */
  focusDistanceMm: number | null;
  displayUnit: LengthUnit;
  sensorLabel: string;
}): HyperfocalResult {
  const {
    cocMm,
    focalLengthMm,
    aperture,
    displayUnit,
    sensorLabel,
  } = params;

  const H = hyperfocalDistanceMm(focalLengthMm, aperture, cocMm);
  const focusedAtHyperfocal =
    params.focusDistanceMm == null ||
    Math.abs(params.focusDistanceMm - H) <= 1e-9;
  const focusDistanceMm = focusedAtHyperfocal
    ? H
    : params.focusDistanceMm!;

  const near = nearLimitMm(H, focusDistanceMm, focalLengthMm);
  const far = farLimitMm(H, focusDistanceMm, focalLengthMm);
  const farIsInfinity = far == null;
  const totalIsInfinity = farIsInfinity;
  const totalDofMm = farIsInfinity ? null : clean(far! - near);

  const explanation = focusedAtHyperfocal
    ? `Focused at hyperfocal ${formatDistanceMm(H, displayUnit, false)} (f=${focalLengthMm} mm, f/${aperture}, c=${cocMm} mm) → near ${formatDistanceMm(near, displayUnit, false)}, far Infinity.`
    : `Focused at ${formatDistanceMm(focusDistanceMm, displayUnit, false)} with H=${formatDistanceMm(H, displayUnit, false)} → near ${formatDistanceMm(near, displayUnit, false)}, far ${formatDistanceMm(far, displayUnit, farIsInfinity)}.`;

  const summaryText = [
    `sensor=${sensorLabel}`,
    `f=${focalLengthMm} mm`,
    `N=${aperture}`,
    `c=${cocMm} mm`,
    `H=${formatDistanceMm(H, displayUnit, false)}`,
    `Dn=${formatDistanceMm(near, displayUnit, false)}`,
    `Df=${formatDistanceMm(far, displayUnit, farIsInfinity)}`,
  ].join(' · ');

  return {
    cocMm,
    focalLengthMm,
    aperture,
    focusDistanceMm,
    focusedAtHyperfocal,
    hyperfocalMm: H,
    nearLimitMm: near,
    farLimitMm: far,
    farIsInfinity,
    totalDofMm,
    totalIsInfinity,
    displayUnit,
    sensorLabel,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: HyperfocalResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export function sensorLabelForPreset(
  presetId: string,
  widthMm?: number,
  heightMm?: number,
): string {
  if (presetId === 'custom' && widthMm && heightMm) {
    return `Custom ${widthMm}×${heightMm} mm`;
  }
  return SENSOR_PRESETS.find((p) => p.id === presetId)?.label ?? presetId;
}

export { DISCLAIMER, MODEL_NOTE, LENGTH_UNITS };
