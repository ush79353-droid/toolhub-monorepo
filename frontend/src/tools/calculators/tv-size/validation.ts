import {
  buildTvSizeResult,
  diagonalToMeters,
  resolveAspect,
  resolveResolution,
} from './calculation';
import {
  ASPECT_PRESETS,
  RESOLUTION_PRESETS,
  type AspectPresetId,
  type DiagonalUnit,
  type DistanceDisplayUnit,
  type ResolutionId,
  type TvSizeFieldErrors,
  type TvSizeInput,
  type TvSizeResult,
} from './types';

const DIAG_UNITS = new Set<DiagonalUnit>(['in', 'cm']);
const DIST_UNITS = new Set<DistanceDisplayUnit>(['m', 'ft']);
const RES_IDS = new Set(RESOLUTION_PRESETS.map((p) => p.id));
const ASPECT_IDS = new Set(ASPECT_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) return null;
  return n;
}

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateTvSizeInput(input: TvSizeInput): TvSizeFieldErrors {
  const errors: TvSizeFieldErrors = {};

  if (!RES_IDS.has(input.resolution as ResolutionId)) {
    errors.form = 'Select a supported resolution.';
  }
  if (!DIAG_UNITS.has(input.screenUnit)) {
    errors.form = 'Select a diagonal unit.';
  }
  if (!DIST_UNITS.has(input.distanceUnit)) {
    errors.form = 'Select a distance unit.';
  }
  if (!ASPECT_IDS.has(input.aspectPreset as AspectPresetId)) {
    errors.form = 'Select an aspect ratio.';
  }

  if (parsePositive(input.screenSize) == null) {
    errors.screenSize = 'Enter a positive screen diagonal.';
  }

  const angle = parseFinite(input.viewingAngleDeg);
  if (angle == null || !(angle > 0) || !(angle < 180)) {
    errors.viewingAngleDeg = 'Enter a viewing angle between 0° and 180°.';
  }

  return errors;
}

export function evaluateTvSize(input: TvSizeInput): {
  errors: TvSizeFieldErrors;
  result: TvSizeResult | null;
} {
  const errors = validateTvSizeInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (!resolveResolution(input.resolution)) {
    return { errors: { form: 'Unsupported resolution.' }, result: null };
  }
  const aspect = resolveAspect(input.aspectPreset);
  if (!aspect) {
    return { errors: { form: 'Unsupported aspect ratio.' }, result: null };
  }

  const sizeVal = parsePositive(input.screenSize)!;
  const viewingAngleDeg = parseFinite(input.viewingAngleDeg)!;
  const diagonalM = diagonalToMeters(sizeVal, input.screenUnit);
  if (!(diagonalM > 0)) {
    return { errors: { form: 'Unable to normalize diagonal.' }, result: null };
  }

  const result = buildTvSizeResult({
    resolution: input.resolution,
    diagonalM,
    aspectA: aspect.a,
    aspectB: aspect.b,
    viewingAngleDeg,
  });

  if (
    !Number.isFinite(result.widthM) ||
    !Number.isFinite(result.heightM) ||
    !Number.isFinite(result.optimalDistanceM) ||
    !Number.isFinite(result.minimalDistanceM) ||
    !Number.isFinite(result.ppi)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyTvSizeEdit(
  prev: TvSizeInput,
  patch: Partial<TvSizeInput>,
): TvSizeInput {
  return { ...prev, ...patch };
}
