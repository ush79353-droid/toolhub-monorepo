import { generateAntipodeResult } from './calculation';
import type {
  AntipodeFieldErrors,
  AntipodeInput,
  AntipodeResult,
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
  raw: string
): { value: number | null; error?: string } {
  const p = parseCoord(raw);
  if (p.blank) return { value: null, error: 'Please enter the latitude.' };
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
  raw: string
): { value: number | null; error?: string } {
  const p = parseCoord(raw);
  if (p.blank) return { value: null, error: 'Please enter the longitude.' };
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

export function evaluateAntipode(input: AntipodeInput): {
  errors: AntipodeFieldErrors;
  result: AntipodeResult | null;
} {
  const errors: AntipodeFieldErrors = {};
  const lat = validateLatitude(input.latitude);
  if (lat.error) errors.latitude = lat.error;
  const lon = validateLongitude(input.longitude);
  if (lon.error) errors.longitude = lon.error;

  if (
    Object.keys(errors).length > 0 ||
    lat.value == null ||
    lon.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateAntipodeResult(lat.value, lon.value),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate antipode coordinates.' },
      result: null,
    };
  }
}
