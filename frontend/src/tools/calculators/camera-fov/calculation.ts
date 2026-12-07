/**
 * Camera FOV — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type CameraFovResult,
  type LengthUnit,
} from './types';

const FULL_FRAME_DIAGONAL_MM = Math.sqrt(36 ** 2 + 24 ** 2);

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

export function sensorDiagonal(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(Math.sqrt(width * width + height * height));
}

/** Angle of view in degrees: 2·atan(S/(2f)). */
export function angleOfViewDegrees(sensorSize: number, focalLength: number): number {
  if (!(sensorSize > 0) || !(focalLength > 0)) return NaN;
  const rad = 2 * Math.atan(sensorSize / (2 * focalLength));
  return clean((rad * 180) / Math.PI);
}

/**
 * Linear FOV at distance d for sensor size S and focal length f.
 * Equivalent to 2·d·tan(AOV/2).
 */
export function fieldOfView(distance: number, sensorSize: number, focalLength: number): number {
  if (!(distance > 0) || !(sensorSize > 0) || !(focalLength > 0)) return NaN;
  return clean((distance * sensorSize) / focalLength);
}

export function requiredDistance(
  coverage: number,
  sensorSize: number,
  focalLength: number,
): number {
  if (!(coverage > 0) || !(sensorSize > 0) || !(focalLength > 0)) return NaN;
  return clean((coverage * focalLength) / sensorSize);
}

export function requiredFocalLength(
  distance: number,
  sensorSize: number,
  coverage: number,
): number {
  if (!(distance > 0) || !(sensorSize > 0) || !(coverage > 0)) return NaN;
  return clean((distance * sensorSize) / coverage);
}

/** Crop factor vs full-frame diagonal. */
export function cropFactor(sensorDiagonalMm: number): number {
  if (!(sensorDiagonalMm > 0)) return NaN;
  return clean(FULL_FRAME_DIAGONAL_MM / sensorDiagonalMm);
}

export function formatLength(mm: number, unit: LengthUnit, digits = 4): string {
  const v = mmToUnit(mm, unit);
  if (!Number.isFinite(v)) return '—';
  return `${Number(v.toPrecision(digits))} ${unit}`;
}

export function formatDegrees(deg: number, digits = 3): string {
  if (!Number.isFinite(deg)) return '—';
  return `${Number(deg.toPrecision(digits))}°`;
}

export function buildCameraFovResult(params: {
  mode: CameraFovResult['mode'];
  sensorWidthMm: number;
  sensorHeightMm: number;
  focalLengthMm: number;
  distanceMm: number | null;
  coverageMm: number | null;
  coverageAxis: 'horizontal' | 'vertical' | 'diagonal';
  displayDistanceUnit: LengthUnit;
  displayCoverageUnit: LengthUnit;
  displayFocalUnit: LengthUnit;
}): CameraFovResult {
  const {
    mode,
    sensorWidthMm,
    sensorHeightMm,
    focalLengthMm,
    distanceMm,
    coverageMm,
    coverageAxis,
    displayDistanceUnit,
    displayCoverageUnit,
    displayFocalUnit,
  } = params;

  const sensorDiagonalMm = sensorDiagonal(sensorWidthMm, sensorHeightMm);
  const aovHDeg = angleOfViewDegrees(sensorWidthMm, focalLengthMm);
  const aovVDeg = angleOfViewDegrees(sensorHeightMm, focalLengthMm);
  const aovDDeg = angleOfViewDegrees(sensorDiagonalMm, focalLengthMm);
  const cf = cropFactor(sensorDiagonalMm);

  let fovHMm: number | null = null;
  let fovVMm: number | null = null;
  let fovDMm: number | null = null;
  let requiredDistanceMm: number | null = null;
  let requiredFocalMm: number | null = null;
  let effectiveDistanceMm = distanceMm;

  const axisSensor =
    coverageAxis === 'horizontal'
      ? sensorWidthMm
      : coverageAxis === 'vertical'
        ? sensorHeightMm
        : sensorDiagonalMm;

  if (mode === 'distance' && coverageMm != null) {
    requiredDistanceMm = requiredDistance(
      coverageMm,
      axisSensor,
      focalLengthMm,
    );
    effectiveDistanceMm = requiredDistanceMm;
  }

  if (mode === 'focal-length' && coverageMm != null && distanceMm != null) {
    requiredFocalMm = requiredFocalLength(distanceMm, axisSensor, coverageMm);
  }

  const fForFov =
    mode === 'focal-length' && requiredFocalMm != null
      ? requiredFocalMm
      : focalLengthMm;

  if (effectiveDistanceMm != null && effectiveDistanceMm > 0 && fForFov > 0) {
    fovHMm = fieldOfView(effectiveDistanceMm, sensorWidthMm, fForFov);
    fovVMm = fieldOfView(effectiveDistanceMm, sensorHeightMm, fForFov);
    fovDMm = fieldOfView(effectiveDistanceMm, sensorDiagonalMm, fForFov);
  }

  const aovForDisplay =
    mode === 'focal-length' && requiredFocalMm != null
      ? {
          h: angleOfViewDegrees(sensorWidthMm, requiredFocalMm),
          v: angleOfViewDegrees(sensorHeightMm, requiredFocalMm),
          d: angleOfViewDegrees(sensorDiagonalMm, requiredFocalMm),
        }
      : { h: aovHDeg, v: aovVDeg, d: aovDDeg };

  let explanation = '';
  if (mode === 'fov' && distanceMm != null && fovHMm != null && fovVMm != null) {
    explanation = `At a distance of ${formatLength(distanceMm, displayDistanceUnit)}, a ${formatLength(focalLengthMm, displayFocalUnit)} lens on a ${formatLength(sensorWidthMm, 'mm')} × ${formatLength(sensorHeightMm, 'mm')} sensor captures about ${formatLength(fovHMm, displayCoverageUnit)} horizontally and ${formatLength(fovVMm, displayCoverageUnit)} vertically (AOV ${formatDegrees(aovHDeg)} × ${formatDegrees(aovVDeg)}).`;
  } else if (
    mode === 'distance' &&
    requiredDistanceMm != null &&
    coverageMm != null
  ) {
    explanation = `To cover ${formatLength(coverageMm, displayCoverageUnit)} on the ${coverageAxis} axis with f = ${formatLength(focalLengthMm, displayFocalUnit)}, place the camera about ${formatLength(requiredDistanceMm, displayDistanceUnit)} from the subject plane.`;
  } else if (
    mode === 'focal-length' &&
    requiredFocalMm != null &&
    distanceMm != null &&
    coverageMm != null
  ) {
    explanation = `At ${formatLength(distanceMm, displayDistanceUnit)}, covering ${formatLength(coverageMm, displayCoverageUnit)} (${coverageAxis}) needs about ${formatLength(requiredFocalMm, displayFocalUnit)} focal length.`;
  }

  const summaryText = [
    `Sensor ${sensorWidthMm}×${sensorHeightMm} mm`,
    `f ${focalLengthMm} mm`,
    `AOV ${formatDegrees(aovForDisplay.h)} / ${formatDegrees(aovForDisplay.v)} / ${formatDegrees(aovForDisplay.d)}`,
    fovHMm != null
      ? `FOV ${formatLength(fovHMm, displayCoverageUnit)} × ${formatLength(fovVMm!, displayCoverageUnit)}`
      : null,
    requiredDistanceMm != null
      ? `D ${formatLength(requiredDistanceMm, displayDistanceUnit)}`
      : null,
    requiredFocalMm != null
      ? `f_req ${formatLength(requiredFocalMm, displayFocalUnit)}`
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    mode,
    sensorWidthMm,
    sensorHeightMm,
    sensorDiagonalMm,
    focalLengthMm: requiredFocalMm ?? focalLengthMm,
    distanceMm: effectiveDistanceMm,
    aovHDeg: aovForDisplay.h,
    aovVDeg: aovForDisplay.v,
    aovDDeg: aovForDisplay.d,
    fovHMm,
    fovVMm,
    fovDMm,
    requiredDistanceMm,
    requiredFocalMm,
    cropFactor: cf,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: CameraFovResult,
  pageUrl: string,
): string {
  return `${result.explanation || result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE, FULL_FRAME_DIAGONAL_MM };
