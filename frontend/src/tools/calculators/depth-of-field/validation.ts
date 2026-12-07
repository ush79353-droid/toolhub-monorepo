import { buildDepthOfFieldResult, unitToMm } from './calculation';
import {
  LENGTH_UNITS,
  SENSOR_PRESETS,
  type DepthOfFieldFieldErrors,
  type DepthOfFieldInput,
  type DepthOfFieldResult,
  type LengthUnit,
  type SensorPresetId,
} from './types';

const UNIT_IDS = new Set(LENGTH_UNITS.map((u) => u.id));
const PRESET_IDS = new Set(SENSOR_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateDepthOfFieldInput(
  input: DepthOfFieldInput,
): DepthOfFieldFieldErrors {
  const errors: DepthOfFieldFieldErrors = {};

  if (!PRESET_IDS.has(input.sensorPreset as SensorPresetId)) {
    errors.form = 'Select a valid sensor preset.';
  }
  if (!UNIT_IDS.has(input.distanceUnit as LengthUnit)) {
    errors.distanceUnit = 'Select a valid distance unit.';
  }

  if (parsePositive(input.cocMm) == null) {
    errors.cocMm = 'Enter a positive circle of confusion (mm).';
  }
  if (parsePositive(input.focalLength) == null) {
    errors.focalLength = 'Enter a positive focal length (mm).';
  }
  if (parsePositive(input.aperture) == null) {
    errors.aperture = 'Enter a positive aperture (f-number).';
  }

  const subject = parsePositive(input.subjectDistance);
  if (subject == null) {
    errors.subjectDistance = 'Enter a positive subject distance.';
  } else {
    const subjectMm = unitToMm(subject, input.distanceUnit);
    const focal = parsePositive(input.focalLength);
    if (
      Number.isFinite(subjectMm) &&
      focal != null &&
      subjectMm <= focal
    ) {
      errors.subjectDistance =
        'Subject distance must be greater than the focal length.';
    }
  }

  return errors;
}

export function evaluateDepthOfField(input: DepthOfFieldInput): {
  errors: DepthOfFieldFieldErrors;
  result: DepthOfFieldResult | null;
} {
  const errors = validateDepthOfFieldInput(input);
  if (
    errors.form ||
    errors.cocMm ||
    errors.focalLength ||
    errors.aperture ||
    errors.subjectDistance ||
    errors.distanceUnit
  ) {
    return { errors, result: null };
  }

  const cocMm = parsePositive(input.cocMm)!;
  const focalLengthMm = parsePositive(input.focalLength)!;
  const aperture = parsePositive(input.aperture)!;
  const subjectDistanceMm = unitToMm(
    parsePositive(input.subjectDistance)!,
    input.distanceUnit,
  );

  return {
    errors,
    result: buildDepthOfFieldResult({
      cocMm,
      focalLengthMm,
      aperture,
      subjectDistanceMm,
      displayUnit: input.distanceUnit,
    }),
  };
}
