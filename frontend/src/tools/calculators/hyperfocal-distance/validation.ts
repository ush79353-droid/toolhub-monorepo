import {
  buildHyperfocalResult,
  cocFromSensorMm,
  sensorLabelForPreset,
  unitToMm,
} from './calculation';
import {
  FOCAL_UNITS,
  LENGTH_UNITS,
  SENSOR_PRESETS,
  type HyperfocalFieldErrors,
  type HyperfocalInput,
  type HyperfocalResult,
  type LengthUnit,
  type SensorPresetId,
} from './types';

const UNIT_IDS = new Set(LENGTH_UNITS.map((u) => u.id));
const FOCAL_UNIT_IDS = new Set(FOCAL_UNITS.map((u) => u.id));
const PRESET_IDS = new Set(SENSOR_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function resolveCocMm(input: HyperfocalInput): number | null {
  if (!input.cocAuto) {
    return parsePositive(input.cocMm);
  }
  if (input.sensorPreset === 'custom') {
    const w = parsePositive(input.sensorWidthMm);
    const h = parsePositive(input.sensorHeightMm);
    if (w == null || h == null) return null;
    const c = cocFromSensorMm(w, h);
    return Number.isFinite(c) && c > 0 ? c : null;
  }
  const preset = SENSOR_PRESETS.find((p) => p.id === input.sensorPreset);
  return preset?.cocMm ?? parsePositive(input.cocMm);
}

export function validateHyperfocalInput(
  input: HyperfocalInput,
): HyperfocalFieldErrors {
  const errors: HyperfocalFieldErrors = {};

  if (!PRESET_IDS.has(input.sensorPreset as SensorPresetId)) {
    errors.form = 'Select a valid sensor preset.';
  }
  if (!UNIT_IDS.has(input.distanceUnit as LengthUnit)) {
    errors.distanceUnit = 'Select a valid distance unit.';
  }
  if (!FOCAL_UNIT_IDS.has(input.focalUnit as LengthUnit)) {
    errors.focalUnit = 'Select a valid focal-length unit.';
  }

  if (input.sensorPreset === 'custom') {
    if (parsePositive(input.sensorWidthMm) == null) {
      errors.sensorWidthMm = 'Enter a positive sensor width (mm).';
    }
    if (parsePositive(input.sensorHeightMm) == null) {
      errors.sensorHeightMm = 'Enter a positive sensor height (mm).';
    }
  }

  if (resolveCocMm(input) == null) {
    errors.cocMm = 'Enter a positive circle of confusion (mm).';
  }

  const focal = parsePositive(input.focalLength);
  if (focal == null) {
    errors.focalLength = 'Enter a positive focal length.';
  }

  if (parsePositive(input.aperture) == null) {
    errors.aperture = 'Enter a positive aperture (f-number).';
  }

  if (input.focusMode === 'custom') {
    const focus = parsePositive(input.focusDistance);
    if (focus == null) {
      errors.focusDistance = 'Enter a positive focus distance.';
    } else if (focal != null) {
      const focusMm = unitToMm(focus, input.distanceUnit);
      const focalMm = unitToMm(focal, input.focalUnit);
      if (
        Number.isFinite(focusMm) &&
        Number.isFinite(focalMm) &&
        focusMm <= focalMm
      ) {
        errors.focusDistance =
          'Focus distance must be greater than the focal length.';
      }
    }
  }

  return errors;
}

export function evaluateHyperfocal(input: HyperfocalInput): {
  errors: HyperfocalFieldErrors;
  result: HyperfocalResult | null;
} {
  const errors = validateHyperfocalInput(input);
  if (
    errors.form ||
    errors.sensorWidthMm ||
    errors.sensorHeightMm ||
    errors.cocMm ||
    errors.focalLength ||
    errors.aperture ||
    errors.focusDistance ||
    errors.distanceUnit ||
    errors.focalUnit
  ) {
    return { errors, result: null };
  }

  const cocMm = resolveCocMm(input)!;
  const focalLengthMm = unitToMm(
    parsePositive(input.focalLength)!,
    input.focalUnit,
  );
  const aperture = parsePositive(input.aperture)!;
  const focusDistanceMm =
    input.focusMode === 'custom'
      ? unitToMm(parsePositive(input.focusDistance)!, input.distanceUnit)
      : null;

  const width =
    input.sensorPreset === 'custom'
      ? parsePositive(input.sensorWidthMm)!
      : undefined;
  const height =
    input.sensorPreset === 'custom'
      ? parsePositive(input.sensorHeightMm)!
      : undefined;

  return {
    errors,
    result: buildHyperfocalResult({
      cocMm,
      focalLengthMm,
      aperture,
      focusDistanceMm,
      displayUnit: input.distanceUnit,
      sensorLabel: sensorLabelForPreset(input.sensorPreset, width, height),
    }),
  };
}
