/**
 * Focal Length Calculator — pure thin-lens + AOV engine.
 * Reuses AOV / diagonal helpers from camera-fov.
 */

import {
  angleOfViewDegrees,
  sensorDiagonal,
} from '@/tools/calculators/camera-fov/calculation';
import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type FocalLengthResult,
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

export function formatLengthMm(
  mm: number | null,
  unit: LengthUnit,
  digits = 5,
): string {
  if (mm == null || !Number.isFinite(mm)) return '—';
  const v = mmToUnit(mm, unit);
  if (!Number.isFinite(v)) return '—';
  return `${Number(v.toPrecision(digits))} ${unit}`;
}

export function formatDegrees(deg: number | null, digits = 4): string {
  if (deg == null || !Number.isFinite(deg)) return '—';
  return `${Number(deg.toPrecision(digits))}°`;
}

/** m = hi / ho */
export function magnification(imageMm: number, objectMm: number): number {
  if (!(imageMm > 0) || !(objectMm > 0)) return NaN;
  return clean(imageMm / objectMm);
}

/** v = m · u */
export function imageDistanceFromMagnification(
  magnificationValue: number,
  objectDistanceMm: number,
): number {
  if (!(magnificationValue > 0) || !(objectDistanceMm > 0)) return NaN;
  return clean(magnificationValue * objectDistanceMm);
}

/** f = m·u / (1+m) */
export function focalLengthFromMagnification(
  magnificationValue: number,
  objectDistanceMm: number,
): number {
  if (!(magnificationValue > 0) || !(objectDistanceMm > 0)) return NaN;
  return clean(
    (magnificationValue * objectDistanceMm) / (1 + magnificationValue),
  );
}

/** f = u·hi / (ho+hi) */
export function focalLengthFromSizes(
  objectSizeMm: number,
  imageSizeMm: number,
  objectDistanceMm: number,
): number {
  if (
    !(objectSizeMm > 0) ||
    !(imageSizeMm > 0) ||
    !(objectDistanceMm > 0)
  ) {
    return NaN;
  }
  return clean(
    (objectDistanceMm * imageSizeMm) / (objectSizeMm + imageSizeMm),
  );
}

/** f = u·v / (u+v) */
export function focalLengthFromDistances(
  objectDistanceMm: number,
  imageDistanceMm: number,
): number {
  if (!(objectDistanceMm > 0) || !(imageDistanceMm > 0)) return NaN;
  return clean(
    (objectDistanceMm * imageDistanceMm) /
      (objectDistanceMm + imageDistanceMm),
  );
}

/** v = f·u / (u−f) when u > f */
export function imageDistanceFromFocal(
  focalMm: number,
  objectDistanceMm: number,
): number {
  if (!(focalMm > 0) || !(objectDistanceMm > 0)) return NaN;
  if (!(objectDistanceMm > focalMm)) return NaN;
  return clean(
    (focalMm * objectDistanceMm) / (objectDistanceMm - focalMm),
  );
}

/** m = v / u */
export function magnificationFromDistances(
  imageDistanceMm: number,
  objectDistanceMm: number,
): number {
  if (!(imageDistanceMm > 0) || !(objectDistanceMm > 0)) return NaN;
  return clean(imageDistanceMm / objectDistanceMm);
}

export { angleOfViewDegrees, sensorDiagonal };

export function buildFocalLengthResult(params: {
  mode: FocalLengthResult['mode'];
  objectSizeMm: number | null;
  imageSizeMm: number | null;
  objectDistanceMm: number | null;
  imageDistanceMm: number | null;
  focalLengthMm: number | null;
  sensorWidthMm: number;
  sensorHeightMm: number;
}): FocalLengthResult {
  const {
    mode,
    objectSizeMm,
    imageSizeMm,
    objectDistanceMm,
    sensorWidthMm,
    sensorHeightMm,
  } = params;

  let magnificationValue: number | null = null;
  let imageDistanceMm = params.imageDistanceMm;
  let focalLengthMm = params.focalLengthMm;

  if (mode === 'focal-from-sizes') {
    magnificationValue = magnification(imageSizeMm!, objectSizeMm!);
    imageDistanceMm = imageDistanceFromMagnification(
      magnificationValue,
      objectDistanceMm!,
    );
    focalLengthMm = focalLengthFromSizes(
      objectSizeMm!,
      imageSizeMm!,
      objectDistanceMm!,
    );
  } else if (mode === 'focal-from-distances') {
    focalLengthMm = focalLengthFromDistances(
      objectDistanceMm!,
      imageDistanceMm!,
    );
    magnificationValue = magnificationFromDistances(
      imageDistanceMm!,
      objectDistanceMm!,
    );
  } else if (mode === 'image-distance') {
    imageDistanceMm = imageDistanceFromFocal(
      focalLengthMm!,
      objectDistanceMm!,
    );
    magnificationValue =
      imageDistanceMm != null && Number.isFinite(imageDistanceMm)
        ? magnificationFromDistances(imageDistanceMm, objectDistanceMm!)
        : null;
  } else {
    // aov-only — focal already provided
    magnificationValue = null;
    imageDistanceMm = null;
  }

  const aovH =
    focalLengthMm != null && Number.isFinite(focalLengthMm)
      ? angleOfViewDegrees(sensorWidthMm, focalLengthMm)
      : null;
  const aovV =
    focalLengthMm != null && Number.isFinite(focalLengthMm)
      ? angleOfViewDegrees(sensorHeightMm, focalLengthMm)
      : null;
  const diag = sensorDiagonal(sensorWidthMm, sensorHeightMm);
  const aovD =
    focalLengthMm != null && Number.isFinite(focalLengthMm)
      ? angleOfViewDegrees(diag, focalLengthMm)
      : null;

  const explanationParts = [
    focalLengthMm != null && Number.isFinite(focalLengthMm)
      ? `f ≈ ${Number(focalLengthMm.toPrecision(6))} mm`
      : null,
    magnificationValue != null && Number.isFinite(magnificationValue)
      ? `m ≈ ${Number(magnificationValue.toPrecision(5))}×`
      : null,
    imageDistanceMm != null && Number.isFinite(imageDistanceMm)
      ? `v ≈ ${Number(imageDistanceMm.toPrecision(6))} mm`
      : null,
    aovH != null
      ? `AOV ${formatDegrees(aovH)}×${formatDegrees(aovV)} (diag ${formatDegrees(aovD)})`
      : null,
  ].filter(Boolean);

  const explanation =
    explanationParts.join(' · ') ||
    'Enter valid optical inputs for the selected mode.';

  const summaryText = explanationParts.join(' · ');

  return {
    mode,
    magnification: magnificationValue,
    objectDistanceMm,
    imageDistanceMm:
      imageDistanceMm != null && Number.isFinite(imageDistanceMm)
        ? imageDistanceMm
        : null,
    focalLengthMm:
      focalLengthMm != null && Number.isFinite(focalLengthMm)
        ? focalLengthMm
        : null,
    sensorWidthMm,
    sensorHeightMm,
    aovHDeg: aovH != null && Number.isFinite(aovH) ? aovH : null,
    aovVDeg: aovV != null && Number.isFinite(aovV) ? aovV : null,
    aovDDeg: aovD != null && Number.isFinite(aovD) ? aovD : null,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: FocalLengthResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE };
