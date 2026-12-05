import {
  convertAltitudeToMeters,
  convertFocalLengthToMeters,
  convertSensorWidthToMeters,
  generateGsdResult,
} from './calculation';
import type { GsdFieldErrors, GsdInput, GsdResult } from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Please enter ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

function parsePositiveInteger(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const parsed = parsePositive(raw, label);
  if (parsed.error || parsed.value == null) return parsed;
  if (!Number.isInteger(parsed.value)) {
    return {
      value: null,
      error: `${label} must be a whole number of pixels.`,
    };
  }
  return parsed;
}

export function evaluateGsd(input: GsdInput): {
  errors: GsdFieldErrors;
  result: GsdResult | null;
} {
  const errors: GsdFieldErrors = {};

  const alt = parsePositive(input.altitude, 'altitude');
  if (alt.error) errors.altitude = alt.error;

  const foc = parsePositive(input.focalLength, 'focal length');
  if (foc.error) errors.focalLength = foc.error;

  const img = parsePositiveInteger(input.imageWidth, 'image width');
  if (img.error) errors.imageWidth = img.error;

  const sens = parsePositive(input.sensorWidth, 'sensor width');
  if (sens.error) errors.sensorWidth = sens.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const altitudeM = convertAltitudeToMeters(
    alt.value!,
    input.altitudeUnit
  );
  const focalM = convertFocalLengthToMeters(foc.value!, input.focalUnit);
  const sensorM = convertSensorWidthToMeters(
    sens.value!,
    input.sensorUnit
  );

  const result = generateGsdResult({
    altitudeM,
    sensorM,
    focalM,
    imageWidthPx: img.value!,
  });

  return { errors, result };
}
