import { generateAzimuthResult } from './calculation';
import type {
  AzimuthFieldErrors,
  AzimuthInput,
  AzimuthResult,
} from './types';

const LAT_MIN = -90;
const LAT_MAX = 90;
const LON_MIN = -180;
const LON_MAX = 180;

function parseCoord(raw: string): {
  value: number | null;
  blank: boolean;
  incomplete: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { value: null, blank: true, incomplete: false, invalid: false };
  }
  if (
    cleaned === '.' ||
    cleaned === '-' ||
    cleaned === '-.' ||
    cleaned.endsWith('.') ||
    /e[+-]?$/i.test(cleaned)
  ) {
    return { value: null, blank: false, incomplete: true, invalid: false };
  }
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  if (/[^\d.eE+-]/.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  return { value: n, blank: false, incomplete: false, invalid: false };
}

export function validateLatitude(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseCoord(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid latitude in degrees.' };
  }
  if (p.value < LAT_MIN || p.value > LAT_MAX) {
    return {
      value: null,
      error: 'Latitude must be between −90° and 90°.',
    };
  }
  return { value: p.value };
}

export function validateLongitude(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseCoord(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid longitude in degrees.' };
  }
  if (p.value < LON_MIN || p.value > LON_MAX) {
    return {
      value: null,
      error: 'Longitude must be between −180° and 180°.',
    };
  }
  return { value: p.value };
}

export function evaluateAzimuth(input: AzimuthInput): {
  errors: AzimuthFieldErrors;
  result: AzimuthResult | null;
} {
  const errors: AzimuthFieldErrors = {};

  const sLat = validateLatitude(
    input.startLatitude,
    'Please enter the starting latitude.'
  );
  if (sLat.error) errors.startLatitude = sLat.error;

  const sLon = validateLongitude(
    input.startLongitude,
    'Please enter the starting longitude.'
  );
  if (sLon.error) errors.startLongitude = sLon.error;

  const eLat = validateLatitude(
    input.endLatitude,
    'Please enter the final latitude.'
  );
  if (eLat.error) errors.endLatitude = eLat.error;

  const eLon = validateLongitude(
    input.endLongitude,
    'Please enter the final longitude.'
  );
  if (eLon.error) errors.endLongitude = eLon.error;

  if (
    Object.keys(errors).length > 0 ||
    sLat.value == null ||
    sLon.value == null ||
    eLat.value == null ||
    eLon.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateAzimuthResult(
        sLat.value,
        sLon.value,
        eLat.value,
        eLon.value
      ),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate azimuth and distance.' },
      result: null,
    };
  }
}
