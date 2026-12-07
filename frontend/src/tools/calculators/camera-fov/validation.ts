import { buildCameraFovResult, unitToMm } from './calculation';
import {
  LENGTH_UNITS,
  MODE_OPTIONS,
  SENSOR_PRESETS,
  type CameraFovFieldErrors,
  type CameraFovInput,
  type CameraFovResult,
  type CalcMode,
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

export function validateCameraFovInput(
  input: CameraFovInput,
): CameraFovFieldErrors {
  const errors: CameraFovFieldErrors = {};

  if (!MODE_IDS.has(input.mode as CalcMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!PRESET_IDS.has(input.sensorPreset as SensorPresetId)) {
    errors.form = 'Select a valid sensor preset.';
  }
  for (const u of [
    input.sensorUnit,
    input.focalUnit,
    input.distanceUnit,
    input.coverageUnit,
  ]) {
    if (!UNIT_IDS.has(u as LengthUnit)) {
      errors.form = 'Select supported length units.';
    }
  }

  if (parsePositive(input.sensorWidth) == null) {
    errors.sensorWidth = 'Enter a positive sensor width.';
  }
  if (parsePositive(input.sensorHeight) == null) {
    errors.sensorHeight = 'Enter a positive sensor height.';
  }

  if (input.mode !== 'focal-length') {
    if (parsePositive(input.focalLength) == null) {
      errors.focalLength = 'Enter a positive focal length.';
    }
  } else if (input.focalLength.trim() && parsePositive(input.focalLength) == null) {
    errors.focalLength = 'Focal length must be positive when provided.';
  }

  if (input.mode === 'fov') {
    if (parsePositive(input.distance) == null) {
      errors.distance = 'Enter a positive camera-to-subject distance.';
    }
    if (parsePositive(input.focalLength) == null) {
      errors.focalLength = 'Enter a positive focal length.';
    }
  }

  if (input.mode === 'distance') {
    if (parsePositive(input.coverage) == null) {
      errors.coverage = 'Enter a positive desired coverage.';
    }
    if (parsePositive(input.focalLength) == null) {
      errors.focalLength = 'Enter a positive focal length.';
    }
  }

  if (input.mode === 'focal-length') {
    if (parsePositive(input.distance) == null) {
      errors.distance = 'Enter a positive camera-to-subject distance.';
    }
    if (parsePositive(input.coverage) == null) {
      errors.coverage = 'Enter a positive desired coverage.';
    }
  }

  return errors;
}

export function evaluateCameraFov(input: CameraFovInput): {
  errors: CameraFovFieldErrors;
  result: CameraFovResult | null;
} {
  const errors = validateCameraFovInput(input);
  if (
    errors.form ||
    errors.sensorWidth ||
    errors.sensorHeight ||
    errors.focalLength ||
    errors.distance ||
    errors.coverage
  ) {
    return { errors, result: null };
  }

  const sw = parsePositive(input.sensorWidth)!;
  const sh = parsePositive(input.sensorHeight)!;
  const sensorWidthMm = unitToMm(sw, input.sensorUnit);
  const sensorHeightMm = unitToMm(sh, input.sensorUnit);

  const focalLengthMm =
    input.mode === 'focal-length'
      ? 1 // placeholder; replaced by requiredFocalMm in the engine
      : unitToMm(parsePositive(input.focalLength)!, input.focalUnit);

  const distanceMm =
    input.mode === 'distance'
      ? null
      : unitToMm(parsePositive(input.distance)!, input.distanceUnit);

  const coverageMm =
    input.mode === 'fov'
      ? null
      : unitToMm(parsePositive(input.coverage)!, input.coverageUnit);

  return {
    errors,
    result: buildCameraFovResult({
      mode: input.mode,
      sensorWidthMm,
      sensorHeightMm,
      focalLengthMm,
      distanceMm,
      coverageMm,
      coverageAxis: input.coverageAxis,
      displayDistanceUnit: input.distanceUnit,
      displayCoverageUnit:
        input.mode === 'fov' ? input.distanceUnit : input.coverageUnit,
      displayFocalUnit: input.focalUnit,
    }),
  };
}
