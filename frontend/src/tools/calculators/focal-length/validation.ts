import { buildFocalLengthResult, unitToMm } from './calculation';
import {
  LENGTH_UNITS,
  MODE_OPTIONS,
  SENSOR_PRESETS,
  type CalcMode,
  type FocalLengthFieldErrors,
  type FocalLengthInput,
  type FocalLengthResult,
  type LengthUnit,
  type SensorPresetId,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));
const UNIT_IDS = new Set(LENGTH_UNITS.map((u) => u.id));
const PRESET_IDS = new Set(SENSOR_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function unitOk(unit: string): unit is LengthUnit {
  return UNIT_IDS.has(unit as LengthUnit);
}

export function validateFocalLengthInput(
  input: FocalLengthInput,
): FocalLengthFieldErrors {
  const errors: FocalLengthFieldErrors = {};

  if (!MODE_IDS.has(input.mode as CalcMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!PRESET_IDS.has(input.sensorPreset as SensorPresetId)) {
    errors.form = 'Select a valid sensor preset.';
  }

  const needSensor = true;
  if (needSensor) {
    if (parsePositive(input.sensorWidth) == null) {
      errors.sensorWidth = 'Enter a positive sensor width (mm).';
    }
    if (parsePositive(input.sensorHeight) == null) {
      errors.sensorHeight = 'Enter a positive sensor height (mm).';
    }
  }

  if (input.mode === 'focal-from-sizes') {
    if (!unitOk(input.objectSizeUnit) || parsePositive(input.objectSize) == null) {
      errors.objectSize = 'Enter a positive object size.';
    }
    if (!unitOk(input.imageSizeUnit) || parsePositive(input.imageSize) == null) {
      errors.imageSize = 'Enter a positive image size.';
    }
    if (
      !unitOk(input.objectDistanceUnit) ||
      parsePositive(input.objectDistance) == null
    ) {
      errors.objectDistance = 'Enter a positive object distance.';
    }
  } else if (input.mode === 'focal-from-distances') {
    if (
      !unitOk(input.objectDistanceUnit) ||
      parsePositive(input.objectDistance) == null
    ) {
      errors.objectDistance = 'Enter a positive object distance.';
    }
    if (
      !unitOk(input.imageDistanceUnit) ||
      parsePositive(input.imageDistance) == null
    ) {
      errors.imageDistance = 'Enter a positive image distance.';
    }
  } else if (input.mode === 'image-distance') {
    if (
      !unitOk(input.focalLengthUnit) ||
      parsePositive(input.focalLength) == null
    ) {
      errors.focalLength = 'Enter a positive focal length.';
    }
    if (
      !unitOk(input.objectDistanceUnit) ||
      parsePositive(input.objectDistance) == null
    ) {
      errors.objectDistance = 'Enter a positive object distance.';
    } else if (
      parsePositive(input.focalLength) != null &&
      unitOk(input.focalLengthUnit) &&
      unitOk(input.objectDistanceUnit)
    ) {
      const f = unitToMm(
        parsePositive(input.focalLength)!,
        input.focalLengthUnit,
      );
      const u = unitToMm(
        parsePositive(input.objectDistance)!,
        input.objectDistanceUnit,
      );
      if (!(u > f)) {
        errors.objectDistance =
          'For a real image, object distance must be greater than focal length.';
      }
    }
  } else {
    // aov-only
    if (
      !unitOk(input.focalLengthUnit) ||
      parsePositive(input.focalLength) == null
    ) {
      errors.focalLength = 'Enter a positive focal length.';
    }
  }

  return errors;
}

export function evaluateFocalLength(input: FocalLengthInput): {
  errors: FocalLengthFieldErrors;
  result: FocalLengthResult | null;
} {
  const errors = validateFocalLengthInput(input);
  if (
    errors.form ||
    errors.objectSize ||
    errors.imageSize ||
    errors.objectDistance ||
    errors.imageDistance ||
    errors.focalLength ||
    errors.sensorWidth ||
    errors.sensorHeight
  ) {
    return { errors, result: null };
  }

  const sensorWidthMm = parsePositive(input.sensorWidth)!;
  const sensorHeightMm = parsePositive(input.sensorHeight)!;

  let objectSizeMm: number | null = null;
  let imageSizeMm: number | null = null;
  let objectDistanceMm: number | null = null;
  let imageDistanceMm: number | null = null;
  let focalLengthMm: number | null = null;

  if (input.mode === 'focal-from-sizes') {
    objectSizeMm = unitToMm(
      parsePositive(input.objectSize)!,
      input.objectSizeUnit,
    );
    imageSizeMm = unitToMm(
      parsePositive(input.imageSize)!,
      input.imageSizeUnit,
    );
    objectDistanceMm = unitToMm(
      parsePositive(input.objectDistance)!,
      input.objectDistanceUnit,
    );
  } else if (input.mode === 'focal-from-distances') {
    objectDistanceMm = unitToMm(
      parsePositive(input.objectDistance)!,
      input.objectDistanceUnit,
    );
    imageDistanceMm = unitToMm(
      parsePositive(input.imageDistance)!,
      input.imageDistanceUnit,
    );
  } else if (input.mode === 'image-distance') {
    focalLengthMm = unitToMm(
      parsePositive(input.focalLength)!,
      input.focalLengthUnit,
    );
    objectDistanceMm = unitToMm(
      parsePositive(input.objectDistance)!,
      input.objectDistanceUnit,
    );
  } else {
    focalLengthMm = unitToMm(
      parsePositive(input.focalLength)!,
      input.focalLengthUnit,
    );
  }

  return {
    errors,
    result: buildFocalLengthResult({
      mode: input.mode,
      objectSizeMm,
      imageSizeMm,
      objectDistanceMm,
      imageDistanceMm,
      focalLengthMm,
      sensorWidthMm,
      sensorHeightMm,
    }),
  };
}
