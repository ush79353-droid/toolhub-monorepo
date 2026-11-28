/**
 * Sunglasses sizing — pure functions, mm base.
 * N = 2L + B · F = 2L + B + E (E optional) · D = F − W
 */

import {
  CHART_SOURCE,
  findSizeByFrameWidth,
  getStylesForShape,
  recommendSizeFromFaceWidth,
} from './chart-data';
import type {
  FaceShape,
  FrameSize,
  LengthUnit,
  MeasurementMode,
  SunglassesResult,
} from './types';
import { FACE_SHAPE_LABELS, MODE_LABELS } from './types';

export const MM_PER_CM = 10;
export const MM_PER_INCH = 25.4;

export function convertLengthToMm(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  return value * MM_PER_INCH;
}

export function convertMmToLength(mm: number, unit: LengthUnit): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  return mm / MM_PER_INCH;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMmToLength(convertLengthToMm(value, from), to);
}

export function fmt(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  mm: number,
  unit: LengthUnit,
  digits = 1,
): string {
  return `${fmt(convertMmToLength(mm, unit), digits)} ${unit}`;
}

/** N = 2L + B */
export function calculateNominalFrameWidth(
  lensWidthMm: number,
  bridgeWidthMm: number,
): number {
  return 2 * lensWidthMm + bridgeWidthMm;
}

/** F = 2L + B + E */
export function calculateEstimatedFrameWidth(
  lensWidthMm: number,
  bridgeWidthMm: number,
  additionalMm: number,
): number {
  return calculateNominalFrameWidth(lensWidthMm, bridgeWidthMm) + additionalMm;
}

/** D = F − W */
export function compareFrameToFaceWidth(
  frameWidthMm: number,
  faceWidthMm: number,
): number {
  return frameWidthMm - faceWidthMm;
}

export function assessFit(diffMm: number): string {
  if (diffMm < -8) {
    return 'Frame may be too narrow relative to your face-width measurement.';
  }
  if (diffMm > 8) {
    return 'Frame may be too wide relative to your face-width measurement.';
  }
  return 'Frame width may fit appropriately relative to your face-width measurement (approximate).';
}

export function getFrameSizeCategory(
  frameWidthMm: number,
): FrameSize | null {
  return findSizeByFrameWidth(frameWidthMm)?.size ?? null;
}

export function calculateSunglassesSize(args: {
  mode: MeasurementMode;
  faceWidthMm: number | null;
  faceLengthMm: number | null;
  templeToTempleMm: number | null;
  lensWidthMm: number | null;
  bridgeWidthMm: number | null;
  templeLengthMm: number | null;
  lensHeightMm: number | null;
  actualFrameWidthMm: number | null;
  additionalFrameWidthMm: number;
  faceShape: FaceShape | null;
}): SunglassesResult | null {
  const {
    mode,
    faceWidthMm,
    faceLengthMm,
    templeToTempleMm,
    lensWidthMm,
    bridgeWidthMm,
    templeLengthMm,
    lensHeightMm,
    actualFrameWidthMm,
    additionalFrameWidthMm,
    faceShape,
  } = args;

  const hasLensBridge =
    lensWidthMm != null &&
    bridgeWidthMm != null &&
    lensWidthMm > 0 &&
    bridgeWidthMm > 0;

  const nominalLensBridgeMm = hasLensBridge
    ? calculateNominalFrameWidth(lensWidthMm!, bridgeWidthMm!)
    : null;

  const estimatedFrameWidthMm =
    hasLensBridge && additionalFrameWidthMm > 0
      ? calculateEstimatedFrameWidth(
          lensWidthMm!,
          bridgeWidthMm!,
          additionalFrameWidthMm,
        )
      : null;

  const comparisonWidthMm =
    actualFrameWidthMm ??
    estimatedFrameWidthMm ??
    (mode === 'face' && (templeToTempleMm ?? faceWidthMm) != null
      ? templeToTempleMm ?? faceWidthMm
      : null);

  const faceRefMm = faceWidthMm ?? templeToTempleMm;

  let widthDifferenceMm: number | null = null;
  let fitAssessment =
    'Insufficient measurements to determine frame-to-face fit.';

  if (
    actualFrameWidthMm != null &&
    faceRefMm != null &&
    actualFrameWidthMm > 0 &&
    faceRefMm > 0
  ) {
    widthDifferenceMm = compareFrameToFaceWidth(actualFrameWidthMm, faceRefMm);
    fitAssessment = assessFit(widthDifferenceMm);
  } else if (
    estimatedFrameWidthMm != null &&
    faceRefMm != null &&
    faceRefMm > 0
  ) {
    widthDifferenceMm = compareFrameToFaceWidth(
      estimatedFrameWidthMm,
      faceRefMm,
    );
    fitAssessment =
      assessFit(widthDifferenceMm) +
      ' (using estimated frame width with your additional allowance).';
  } else if (nominalLensBridgeMm != null && faceRefMm != null) {
    fitAssessment =
      'Nominal lens+bridge sum is available, but it is not overall frame width — enter actual frame width or a verified endpiece allowance for a fit comparison.';
  }

  // Size recommendation: prefer actual/estimated frame width, else face width heuristic
  const sizeSourceMm =
    actualFrameWidthMm ??
    estimatedFrameWidthMm ??
    (mode === 'face' ? templeToTempleMm ?? faceWidthMm : nominalLensBridgeMm);

  let recommendedSize: FrameSize | null = null;
  let recommendedRangeMm: { min: number; max: number } | null = null;
  let lensWidthSuggestion: string | null = null;
  let bridgeSuggestion: string | null = null;
  let templeSuggestion: string | null = null;

  if (sizeSourceMm != null && sizeSourceMm > 0) {
    const row =
      actualFrameWidthMm != null || estimatedFrameWidthMm != null
        ? findSizeByFrameWidth(sizeSourceMm)
        : recommendSizeFromFaceWidth(sizeSourceMm);
    if (row) {
      recommendedSize = row.size;
      recommendedRangeMm = {
        min: row.frameWidthMinMm,
        max: row.frameWidthMaxMm,
      };
      lensWidthSuggestion = `${row.lensWidthMinMm}–${row.lensWidthMaxMm} mm`;
      bridgeSuggestion = `${row.bridgeMinMm}–${row.bridgeMaxMm} mm`;
      templeSuggestion = `${row.templeMinMm}–${row.templeMaxMm} mm`;
    }
  }

  if (
    recommendedSize == null &&
    nominalLensBridgeMm == null &&
    faceRefMm == null &&
    actualFrameWidthMm == null
  ) {
    return null;
  }

  const warnings: string[] = [
    'Sizing is approximate. Brands, hinges, and lens shapes vary — try on when possible.',
    'UV protection is separate from frame size; check UV-blocking specs independently.',
  ];
  if (nominalLensBridgeMm != null && actualFrameWidthMm == null) {
    warnings.push(
      `Nominal lens+bridge sum (${fmt(nominalLensBridgeMm, 1)} mm) is not guaranteed overall frame width.`,
    );
  }
  if (faceShape) {
    warnings.push(
      'Face-shape style tips are fashion suggestions, not mandatory fitting rules.',
    );
  }

  const frameStyles = faceShape ? [...getStylesForShape(faceShape)] : [];

  const formulaSteps: string[] = [
    `Mode: ${MODE_LABELS[mode]}`,
  ];
  if (hasLensBridge) {
    formulaSteps.push(
      `N = 2L + B = 2×${fmt(lensWidthMm!, 1)} + ${fmt(bridgeWidthMm!, 1)} = ${fmt(nominalLensBridgeMm!, 1)} mm`,
    );
  }
  if (estimatedFrameWidthMm != null) {
    formulaSteps.push(
      `F ≈ N + E = ${fmt(nominalLensBridgeMm!, 1)} + ${fmt(additionalFrameWidthMm, 1)} = ${fmt(estimatedFrameWidthMm, 1)} mm`,
    );
  }
  if (widthDifferenceMm != null && faceRefMm != null) {
    formulaSteps.push(
      `D = F − W = ${fmt(comparisonWidthMm ?? 0, 1)} − ${fmt(faceRefMm, 1)} = ${fmt(widthDifferenceMm, 1)} mm`,
    );
  }
  if (recommendedSize && recommendedRangeMm) {
    formulaSteps.push(
      `Recommended size ${recommendedSize} (frame ≈ ${recommendedRangeMm.min}–${recommendedRangeMm.max} mm)`,
    );
  }
  if (faceShape) {
    formulaSteps.push(`Face shape: ${FACE_SHAPE_LABELS[faceShape]}`);
  }

  const explanation =
    recommendedSize != null
      ? `Approximate sunglasses size ${recommendedSize} from the Omega retail frame-width chart` +
        (faceShape
          ? ` with optional ${FACE_SHAPE_LABELS[faceShape].toLowerCase()} style tips`
          : '') +
        '.'
      : 'Enter face width and/or lens+bridge (and ideally overall frame width) for a size recommendation.';

  return {
    mode,
    faceWidthMm,
    faceLengthMm,
    templeToTempleMm,
    lensWidthMm,
    bridgeWidthMm,
    templeLengthMm,
    lensHeightMm,
    additionalFrameWidthMm,
    nominalLensBridgeMm,
    estimatedFrameWidthMm,
    actualFrameWidthMm,
    comparisonWidthMm,
    widthDifferenceMm,
    recommendedSize,
    recommendedRangeMm,
    lensWidthSuggestion,
    bridgeSuggestion,
    templeSuggestion,
    fitAssessment,
    faceShape,
    frameStyles,
    chartSource: CHART_SOURCE,
    approximate: true,
    explanation,
    warnings,
    formulaSteps,
  };
}
