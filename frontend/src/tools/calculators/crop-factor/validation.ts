import { buildCropFactorResult } from './calculation';
import {
  MODE_OPTIONS,
  SENSOR_PRESETS,
  type CalcMode,
  type CropFactorFieldErrors,
  type CropFactorInput,
  type CropFactorResult,
  type SensorPresetId,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));
const PRESET_IDS = new Set(SENSOR_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateCropFactorInput(
  input: CropFactorInput,
): CropFactorFieldErrors {
  const errors: CropFactorFieldErrors = {};

  if (!MODE_IDS.has(input.mode as CalcMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!PRESET_IDS.has(input.sensorPreset as SensorPresetId)) {
    errors.form = 'Select a valid sensor preset.';
  }

  if (parsePositive(input.sensorWidth) == null) {
    errors.sensorWidth = 'Enter a positive sensor width (mm).';
  }
  if (parsePositive(input.sensorHeight) == null) {
    errors.sensorHeight = 'Enter a positive sensor height (mm).';
  }

  if (input.mode === 'to-equivalent') {
    if (parsePositive(input.actualFocal) == null) {
      errors.actualFocal = 'Enter a positive actual focal length (mm).';
    }
  } else if (parsePositive(input.equivalentFocal) == null) {
    errors.equivalentFocal =
      'Enter a positive desired full-frame equivalent (mm).';
  }

  if (input.aperture.trim()) {
    if (parsePositive(input.aperture) == null) {
      errors.aperture = 'Aperture must be a positive f-number when provided.';
    }
  }

  return errors;
}

export function evaluateCropFactor(input: CropFactorInput): {
  errors: CropFactorFieldErrors;
  result: CropFactorResult | null;
} {
  const errors = validateCropFactorInput(input);
  if (
    errors.form ||
    errors.sensorWidth ||
    errors.sensorHeight ||
    errors.actualFocal ||
    errors.equivalentFocal ||
    errors.aperture
  ) {
    return { errors, result: null };
  }

  const widthMm = parsePositive(input.sensorWidth)!;
  const heightMm = parsePositive(input.sensorHeight)!;
  const aperture = input.aperture.trim()
    ? parsePositive(input.aperture)
    : null;

  return {
    errors,
    result: buildCropFactorResult({
      widthMm,
      heightMm,
      mode: input.mode,
      actualFocalMm:
        input.mode === 'to-equivalent'
          ? parsePositive(input.actualFocal)
          : null,
      equivalentFocalMm:
        input.mode === 'from-equivalent'
          ? parsePositive(input.equivalentFocal)
          : null,
      aperture,
    }),
  };
}
