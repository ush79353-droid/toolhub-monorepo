/**
 * Crop Factor Calculator — pure engine (no React / HTTP / Mongo).
 * Reuses diagonal / crop helpers from camera-fov where possible.
 */

import {
  FULL_FRAME_DIAGONAL_MM,
  cropFactor as diagonalCropFactor,
  sensorDiagonal,
} from '@/tools/calculators/camera-fov/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type CropFactorResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export { FULL_FRAME_DIAGONAL_MM, sensorDiagonal };

export function cropFactorFromDiagonal(diagonalMm: number): number {
  return diagonalCropFactor(diagonalMm);
}

export function cropFactorFromDimensions(
  widthMm: number,
  heightMm: number,
): number {
  return cropFactorFromDiagonal(sensorDiagonal(widthMm, heightMm));
}

export function horizontalCropFactor(widthMm: number): number {
  if (!(widthMm > 0)) return NaN;
  return clean(36 / widthMm);
}

export function verticalCropFactor(heightMm: number): number {
  if (!(heightMm > 0)) return NaN;
  return clean(24 / heightMm);
}

export function equivalentFocalLength(
  actualMm: number,
  cropFactor: number,
): number {
  if (!(actualMm > 0) || !(cropFactor > 0)) return NaN;
  return clean(actualMm * cropFactor);
}

export function actualFocalFromEquivalent(
  equivalentMm: number,
  cropFactor: number,
): number {
  if (!(equivalentMm > 0) || !(cropFactor > 0)) return NaN;
  return clean(equivalentMm / cropFactor);
}

/** DOF-comparable aperture only — not an exposure change. */
export function equivalentAperture(
  fNumber: number,
  cropFactor: number,
): number {
  if (!(fNumber > 0) || !(cropFactor > 0)) return NaN;
  return clean(fNumber * cropFactor);
}

export function formatCropFactor(cf: number, digits = 2): string {
  if (!Number.isFinite(cf)) return '—';
  return `${cf.toFixed(digits)}×`;
}

export function buildCropFactorResult(params: {
  widthMm: number;
  heightMm: number;
  mode: 'to-equivalent' | 'from-equivalent';
  actualFocalMm: number | null;
  equivalentFocalMm: number | null;
  aperture: number | null;
}): CropFactorResult {
  const { widthMm, heightMm, mode, aperture } = params;
  const diagonalMm = sensorDiagonal(widthMm, heightMm);
  const cf = cropFactorFromDiagonal(diagonalMm);
  const cropFactorH = horizontalCropFactor(widthMm);
  const cropFactorV = verticalCropFactor(heightMm);

  let actualFocalMm: number;
  let equivalentFocalMm: number;

  if (mode === 'to-equivalent') {
    actualFocalMm = params.actualFocalMm!;
    equivalentFocalMm = equivalentFocalLength(actualFocalMm, cf);
  } else {
    equivalentFocalMm = params.equivalentFocalMm!;
    actualFocalMm = actualFocalFromEquivalent(equivalentFocalMm, cf);
  }

  const eqAperture =
    aperture != null ? equivalentAperture(aperture, cf) : null;

  const explanation =
    mode === 'to-equivalent'
      ? `${actualFocalMm} mm × ${formatCropFactor(cf)} ≈ ${Number(equivalentFocalMm.toPrecision(6))} mm full-frame equivalent (FOV). Physical focal length and exposure f-number are unchanged.`
      : `To get ≈${equivalentFocalMm} mm full-frame FOV on this sensor (CF ${formatCropFactor(cf)}), use about ${Number(actualFocalMm.toPrecision(6))} mm actual focal length.`;

  const summaryText = [
    `Sensor ${widthMm}×${heightMm} mm`,
    `D ${Number(diagonalMm.toPrecision(5))} mm`,
    `CF ${formatCropFactor(cf)}`,
    `F ${actualFocalMm} → ${Number(equivalentFocalMm.toPrecision(6))} mm eq`,
    eqAperture != null
      ? `f/${aperture} → ~f/${Number(eqAperture.toPrecision(4))} DOF-eq`
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    widthMm,
    heightMm,
    diagonalMm,
    fullFrameDiagonalMm: FULL_FRAME_DIAGONAL_MM,
    cropFactor: cf,
    cropFactorH,
    cropFactorV,
    actualFocalMm,
    equivalentFocalMm,
    aperture,
    equivalentAperture: eqAperture,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: CropFactorResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE };
