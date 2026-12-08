/**
 * TV Mounting Height Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  ASPECT_A,
  ASPECT_B,
  CM_PER_M,
  DISCLAIMER,
  IN_PER_M,
  MODEL_NOTE,
  M_PER_INCH,
  type DiagonalUnit,
  type DistanceMode,
  type LengthUnit,
  type TvMountingHeightResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function diagonalToMeters(value: number, unit: DiagonalUnit): number {
  if (!(value > 0)) return NaN;
  if (unit === 'in') return clean(value * M_PER_INCH);
  return clean(value / CM_PER_M);
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  if (unit === 'm') return value;
  if (unit === 'cm') return clean(value / CM_PER_M);
  return clean(value * M_PER_INCH);
}

export function metersToLength(meters: number, unit: LengthUnit): number {
  if (!Number.isFinite(meters)) return NaN;
  if (unit === 'm') return meters;
  if (unit === 'cm') return clean(meters * CM_PER_M);
  return clean(meters * IN_PER_M);
}

export function screenWidthFromDiagonal(
  diagonal: number,
  a = ASPECT_A,
  b = ASPECT_B,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * a) / Math.sqrt(a * a + b * b));
}

export function screenHeightFromDiagonal(
  diagonal: number,
  a = ASPECT_A,
  b = ASPECT_B,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * b) / Math.sqrt(a * a + b * b));
}

/**
 * Optimal watching distance from screen width and horizontal FOV θ (°):
 * D = W / (2 tan(θ/2))
 */
export function optimalWatchingDistance(
  widthM: number,
  viewingAngleDeg: number,
): number {
  if (!(widthM > 0) || !(viewingAngleDeg > 0) || !(viewingAngleDeg < 180)) {
    return NaN;
  }
  const t = Math.tan(degToRad(viewingAngleDeg) / 2);
  if (!(t > 0)) return NaN;
  return clean(widthM / (2 * t));
}

/**
 * Ideal TV center height.
 * Omni fixture model: TVH = WH + D · tan(θ) using the same viewing angle θ
 * that sets optimal distance (not the physical tilt β).
 */
export function tvCenterHeight(
  watchingHeightM: number,
  distanceM: number,
  viewingAngleDeg: number,
): number {
  if (!(watchingHeightM > 0) || !(distanceM > 0)) return NaN;
  if (!Number.isFinite(viewingAngleDeg) || Math.abs(viewingAngleDeg) >= 90) {
    return NaN;
  }
  return clean(watchingHeightM + distanceM * Math.tan(degToRad(viewingAngleDeg)));
}

/** Vertical projected screen height Hv = H · cos(β). */
export function projectedScreenHeight(
  heightM: number,
  tiltAngleDeg: number,
): number {
  if (!(heightM > 0) || !Number.isFinite(tiltAngleDeg)) return NaN;
  if (Math.abs(tiltAngleDeg) >= 90) return NaN;
  return clean(heightM * Math.cos(degToRad(tiltAngleDeg)));
}

export function tvBottomHeight(
  centerM: number,
  projectedHeightM: number,
): number {
  if (!Number.isFinite(centerM) || !(projectedHeightM > 0)) return NaN;
  return clean(centerM - projectedHeightM / 2);
}

export function tvTopHeight(
  centerM: number,
  projectedHeightM: number,
): number {
  if (!Number.isFinite(centerM) || !(projectedHeightM > 0)) return NaN;
  return clean(centerM + projectedHeightM / 2);
}

export function formatMetersAsCm(meters: number, digits = 1): string {
  if (!Number.isFinite(meters)) return '—';
  return `${(meters * CM_PER_M).toFixed(digits)} cm`;
}

export function formatDualLength(meters: number): string {
  if (!Number.isFinite(meters)) return '—';
  const cm = meters * CM_PER_M;
  const inches = meters * IN_PER_M;
  return `${cm.toFixed(1)} cm (${inches.toFixed(1)} in)`;
}

export function formatResultSummary(
  result: TvMountingHeightResult,
  pageUrl: string,
): string {
  return [
    `Screen ${formatDualLength(result.diagonalM)} diagonal (16:9)`,
    `Eye height ${formatDualLength(result.watchingHeightM)}`,
    `Viewing angle ${result.viewingAngleDeg}° · tilt ${result.tiltAngleDeg}°`,
    `Distance ${formatDualLength(result.distanceM)} (${result.distanceMode})`,
    `TV center ${formatDualLength(result.tvCenterM)}`,
    `Bottom ${formatDualLength(result.tvBottomM)} · top ${formatDualLength(result.tvTopM)}`,
    pageUrl,
  ].join('\n');
}

export function buildTvMountingHeightResult(args: {
  diagonalM: number;
  watchingHeightM: number;
  viewingAngleDeg: number;
  tiltAngleDeg: number;
  distanceMode: DistanceMode;
  distanceM: number;
}): TvMountingHeightResult {
  const {
    diagonalM,
    watchingHeightM,
    viewingAngleDeg,
    tiltAngleDeg,
    distanceMode,
    distanceM,
  } = args;

  const widthM = screenWidthFromDiagonal(diagonalM);
  const heightM = screenHeightFromDiagonal(diagonalM);
  const optimalDistanceM = optimalWatchingDistance(widthM, viewingAngleDeg);
  const tvCenterM = tvCenterHeight(
    watchingHeightM,
    distanceM,
    viewingAngleDeg,
  );
  const projectedHeightM = projectedScreenHeight(heightM, tiltAngleDeg);
  const tvBottomM = tvBottomHeight(tvCenterM, projectedHeightM);
  const tvTopM = tvTopHeight(tvCenterM, projectedHeightM);

  const explanation = `W≈${(widthM * CM_PER_M).toFixed(1)} cm, H≈${(heightM * CM_PER_M).toFixed(1)} cm. D=${distanceMode === 'optimal' ? 'optimal' : 'custom'} ${(distanceM * CM_PER_M).toFixed(1)} cm. TVH = WH + D·tan(θ) ≈ ${(tvCenterM * CM_PER_M).toFixed(1)} cm. Bottom ≈ ${(tvBottomM * CM_PER_M).toFixed(1)} cm.`;

  return {
    diagonalM,
    widthM,
    heightM,
    watchingHeightM,
    viewingAngleDeg,
    tiltAngleDeg,
    distanceMode,
    distanceM,
    optimalDistanceM,
    tvCenterM,
    tvBottomM,
    tvTopM,
    projectedHeightM,
    summaryText: `Center ${formatMetersAsCm(tvCenterM)} · bottom ${formatMetersAsCm(tvBottomM)} · D ${formatMetersAsCm(distanceM)}`,
    explanation,
  };
}

export { DISCLAIMER, MODEL_NOTE };
