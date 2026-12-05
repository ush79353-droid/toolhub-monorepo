import {
  calculateCatchmentAreaM2,
  convertAreaFromSquareMeters,
  convertAreaToSquareMeters,
  convertDepthToMeters,
  convertLengthToMeters,
  formatNumber,
  generateRainfallResult,
} from './calculation';
import type {
  RainfallFieldErrors,
  RainfallInput,
  RainfallResult,
} from './types';

function parseNum(raw: string): {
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

function requirePositive(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNum(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid number.' };
  }
  if (!(p.value > 0)) {
    return { value: null, error: 'Value must be greater than zero.' };
  }
  return { value: p.value };
}

function requireNonNegative(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNum(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.incomplete) return { value: null };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid number.' };
  }
  if (p.value < 0) {
    return { value: null, error: 'Value cannot be negative.' };
  }
  return { value: p.value };
}

export function evaluateRainfall(input: RainfallInput): {
  errors: RainfallFieldErrors;
  result: RainfallResult | null;
  /** Synced area string when derived from L×W */
  syncedArea?: string;
} {
  const errors: RainfallFieldErrors = {};

  let lengthM: number | null = null;
  let widthM: number | null = null;
  let areaM2: number | null = null;

  if (input.areaSource === 'dimensions') {
    const len = requirePositive(input.length, 'Please enter the catchment length.');
    const wid = requirePositive(input.width, 'Please enter the catchment width.');
    if (len.error) errors.length = len.error;
    if (wid.error) errors.width = wid.error;
    if (len.value != null && wid.value != null) {
      try {
        lengthM = convertLengthToMeters(len.value, input.lengthUnit);
        widthM = convertLengthToMeters(wid.value, input.widthUnit);
        areaM2 = calculateCatchmentAreaM2(lengthM, widthM);
      } catch {
        errors.form = 'Unable to calculate catchment area.';
      }
    }
  } else {
    const area = requirePositive(
      input.area,
      'Please enter the catchment area.'
    );
    if (area.error) errors.area = area.error;
    else if (area.value != null) {
      areaM2 = convertAreaToSquareMeters(area.value, input.areaUnit);
    }
  }

  const depth = requireNonNegative(
    input.depth,
    'Please enter the rainfall depth.'
  );
  if (depth.error) errors.depth = depth.error;

  if (
    Object.keys(errors).length > 0 ||
    areaM2 == null ||
    depth.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const depthM = convertDepthToMeters(depth.value, input.depthUnit);
    const result = generateRainfallResult({
      lengthM,
      widthM,
      areaM2,
      depthM,
      areaUnit: input.areaUnit,
      depthUnit: input.depthUnit,
      volumeUnit: input.volumeUnit,
      areaSource: input.areaSource,
    });
    const syncedArea =
      input.areaSource === 'dimensions'
        ? formatNumber(convertAreaFromSquareMeters(areaM2, input.areaUnit))
        : undefined;
    return { errors, result, syncedArea };
  } catch {
    return {
      errors: { form: 'Unable to calculate rainfall volume.' },
      result: null,
    };
  }
}
