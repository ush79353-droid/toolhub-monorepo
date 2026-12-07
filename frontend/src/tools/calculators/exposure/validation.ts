import { buildExposureResult, parseShutterSeconds } from './calculation';
import type {
  ExposureFieldErrors,
  ExposureInput,
  ExposureResult,
} from './types';

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parseNonNegative(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateExposureInput(
  input: ExposureInput,
): ExposureFieldErrors {
  const errors: ExposureFieldErrors = {};

  if (parsePositive(input.aperture) == null) {
    errors.aperture = 'Enter a positive aperture (f-number).';
  }

  if (input.focalLength.trim()) {
    if (parsePositive(input.focalLength) == null) {
      errors.focalLength = 'Focal length must be a positive number (mm).';
    }
  }

  if (parseShutterSeconds(input.shutterSeconds) == null) {
    errors.shutterSeconds =
      'Enter a positive shutter time (e.g. 1/125 or 0.008).';
  }

  if (parsePositive(input.iso) == null) {
    errors.iso = 'Enter a positive ISO value.';
  }

  if (input.ndOpticalDensity.trim()) {
    if (parseNonNegative(input.ndOpticalDensity) == null) {
      errors.ndOpticalDensity =
        'ND optical density must be zero or a positive number.';
    }
  }

  if (parseFinite(input.compensationEv) == null) {
    errors.compensationEv = 'Enter a finite compensation in EV stops.';
  }

  return errors;
}

export function evaluateExposure(input: ExposureInput): {
  errors: ExposureFieldErrors;
  result: ExposureResult | null;
} {
  const errors = validateExposureInput(input);
  if (
    errors.aperture ||
    errors.focalLength ||
    errors.shutterSeconds ||
    errors.iso ||
    errors.ndOpticalDensity ||
    errors.compensationEv
  ) {
    return { errors, result: null };
  }

  const aperture = parsePositive(input.aperture)!;
  const shutterSeconds = parseShutterSeconds(input.shutterSeconds)!;
  const iso = parsePositive(input.iso)!;
  const ndOpticalDensity = input.ndOpticalDensity.trim()
    ? parseNonNegative(input.ndOpticalDensity)!
    : 0;
  const compensationEv = parseFinite(input.compensationEv)!;
  const focalLengthMm = input.focalLength.trim()
    ? parsePositive(input.focalLength)
    : null;

  return {
    errors,
    result: buildExposureResult({
      aperture,
      focalLengthMm,
      shutterSeconds,
      iso,
      ndOpticalDensity,
      compensationEv,
    }),
  };
}
