/**
 * TV Size Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  ACUITY_ARCMIN_DEG,
  ASPECT_PRESETS,
  CM_PER_M,
  DISCLAIMER,
  FT_PER_M,
  MODEL_NOTE,
  M_PER_INCH,
  RESOLUTION_PRESETS,
  type AspectPresetId,
  type DiagonalUnit,
  type DistanceDisplayUnit,
  type ResolutionId,
  type TvSizeResult,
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

export function metersToInches(meters: number): number {
  if (!Number.isFinite(meters)) return NaN;
  return clean(meters / M_PER_INCH);
}

export function metersToFeet(meters: number): number {
  if (!Number.isFinite(meters)) return NaN;
  return clean(meters * FT_PER_M);
}

export function resolveAspect(
  preset: AspectPresetId,
): { a: number; b: number; label: string } | null {
  const row = ASPECT_PRESETS.find((p) => p.id === preset);
  if (!row) return null;
  return { a: row.a, b: row.b, label: row.label };
}

export function resolveResolution(id: ResolutionId): {
  verticalPx: number;
  horizontalPx16x9: number;
  label: string;
} | null {
  const row = RESOLUTION_PRESETS.find((p) => p.id === id);
  if (!row) return null;
  return {
    verticalPx: row.verticalPx,
    horizontalPx16x9: row.horizontalPx16x9,
    label: row.label,
  };
}

/**
 * Horizontal pixel count for the active aspect.
 * 16:9 uses the standard profile table; other aspects scale Nh = round(Nv · a/b)
 * so vertical “p” count stays authoritative.
 */
export function horizontalPixelsForAspect(
  resolution: ResolutionId,
  aspectA: number,
  aspectB: number,
): number {
  const res = resolveResolution(resolution);
  if (!res || !(aspectA > 0) || !(aspectB > 0)) return NaN;
  const is16x9 = Math.abs(aspectA / aspectB - 16 / 9) < 1e-9;
  if (is16x9) return res.horizontalPx16x9;
  return Math.max(1, Math.round((res.verticalPx * aspectA) / aspectB));
}

export function screenWidthFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * a) / Math.sqrt(a * a + b * b));
}

export function screenHeightFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * b) / Math.sqrt(a * a + b * b));
}

/** Dopt = W / (2 tan(θ/2)) */
export function optimalViewingDistance(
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

/** Horizontal pixel pitch P = W / Nh */
export function pixelPitch(widthM: number, horizontalPx: number): number {
  if (!(widthM > 0) || !(horizontalPx > 0)) return NaN;
  return clean(widthM / horizontalPx);
}

/**
 * Minimum distance where one pixel subtends the acuity angle (default 1′):
 * Dmin = P / (2 tan(α/2)), α in degrees.
 * Theoretical pixel-visibility distance — not a subjective “comfort” seat.
 */
export function minimalViewingDistance(
  widthM: number,
  horizontalPx: number,
  acuityDeg: number = ACUITY_ARCMIN_DEG,
): number {
  if (!(widthM > 0) || !(horizontalPx > 0) || !(acuityDeg > 0) || !(acuityDeg < 10)) {
    return NaN;
  }
  const p = pixelPitch(widthM, horizontalPx);
  const t = Math.tan(degToRad(acuityDeg) / 2);
  if (!(p > 0) || !(t > 0)) return NaN;
  return clean(p / (2 * t));
}

/** PPI = √(Nh² + Nv²) / Sin */
export function screenPpi(
  horizontalPx: number,
  verticalPx: number,
  diagonalIn: number,
): number {
  if (!(horizontalPx > 0) || !(verticalPx > 0) || !(diagonalIn > 0)) return NaN;
  return clean(
    Math.sqrt(horizontalPx * horizontalPx + verticalPx * verticalPx) /
      diagonalIn,
  );
}

export function formatMetersCm(meters: number, digits = 1): string {
  if (!Number.isFinite(meters)) return '—';
  return `${(meters * CM_PER_M).toFixed(digits)} cm`;
}

export function formatDistance(
  meters: number,
  unit: DistanceDisplayUnit,
): string {
  if (!Number.isFinite(meters)) return '—';
  if (unit === 'ft') return `${metersToFeet(meters).toFixed(2)} ft`;
  return `${meters.toFixed(2)} m`;
}

export function formatDualDistance(meters: number): string {
  if (!Number.isFinite(meters)) return '—';
  return `${meters.toFixed(2)} m (${metersToFeet(meters).toFixed(2)} ft)`;
}

export function formatResultSummary(
  result: TvSizeResult,
  pageUrl: string,
): string {
  return [
    `${result.resolution} · ${result.diagonalIn.toFixed(1)} in · ${result.aspectA}:${result.aspectB}`,
    `W ${formatMetersCm(result.widthM)} · H ${formatMetersCm(result.heightM)}`,
    `Dopt ${formatDualDistance(result.optimalDistanceM)}`,
    `Dmin ${formatDualDistance(result.minimalDistanceM)} (1′ acuity)`,
    `PPI ${result.ppi.toFixed(1)}`,
    pageUrl,
  ].join('\n');
}

export function buildTvSizeResult(args: {
  resolution: ResolutionId;
  diagonalM: number;
  aspectA: number;
  aspectB: number;
  viewingAngleDeg: number;
}): TvSizeResult {
  const { resolution, diagonalM, aspectA, aspectB, viewingAngleDeg } = args;
  const res = resolveResolution(resolution)!;
  const horizontalPx = horizontalPixelsForAspect(resolution, aspectA, aspectB);
  const verticalPx = res.verticalPx;
  const widthM = screenWidthFromDiagonal(diagonalM, aspectA, aspectB);
  const heightM = screenHeightFromDiagonal(diagonalM, aspectA, aspectB);
  const diagonalIn = metersToInches(diagonalM);
  const optimalDistanceM = optimalViewingDistance(widthM, viewingAngleDeg);
  const minimalDistanceM = minimalViewingDistance(widthM, horizontalPx);
  const pitch = pixelPitch(widthM, horizontalPx);
  const ppi = screenPpi(horizontalPx, verticalPx, diagonalIn);

  const explanation = `W≈${formatMetersCm(widthM)}, H≈${formatMetersCm(heightM)}, ${horizontalPx}×${verticalPx}, PPI≈${ppi.toFixed(1)}. Dopt≈${optimalDistanceM.toFixed(2)} m · Dmin≈${minimalDistanceM.toFixed(2)} m at 1′.`;

  return {
    resolution,
    horizontalPx,
    verticalPx,
    aspectA,
    aspectB,
    diagonalM,
    diagonalIn,
    widthM,
    heightM,
    viewingAngleDeg,
    optimalDistanceM,
    minimalDistanceM,
    pixelPitchM: pitch,
    ppi,
    acuityArcminDeg: ACUITY_ARCMIN_DEG,
    summaryText: `W ${formatMetersCm(widthM)} · Dopt ${optimalDistanceM.toFixed(2)} m · PPI ${ppi.toFixed(1)}`,
    explanation,
  };
}

export { DISCLAIMER, MODEL_NOTE };
