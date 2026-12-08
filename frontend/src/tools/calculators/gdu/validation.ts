import { calculateGdu } from './calculation';
import type { GduFieldErrors, GduInput, GduResult } from './types';

export interface GduValidation {
  isValid: boolean;
  errors: GduFieldErrors;
  result: GduResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateGduInput(input: GduInput): GduValidation {
  const maxCrop = parseNum(input.maxCropTemp);
  const base = parseNum(input.baseTemp);
  const maxT = parseNum(input.maxTemp);
  const minT = parseNum(input.minTemp);

  if (maxCrop.blank && base.blank && maxT.blank && minT.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GduFieldErrors = {};
  if (maxCrop.blank || maxCrop.invalid || maxCrop.value === null) {
    errors.maxCropTemp = 'Enter maximum growing temperature.';
  }
  if (base.blank || base.invalid || base.value === null) {
    errors.baseTemp = 'Enter base temperature.';
  }
  if (maxT.blank || maxT.invalid || maxT.value === null) {
    errors.maxTemp = 'Enter daily maximum temperature.';
  }
  if (minT.blank || minT.invalid || minT.value === null) {
    errors.minTemp = 'Enter daily minimum temperature.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGdu({
      unit: input.unit,
      maxCropTemp: maxCrop.value!,
      baseTemp: base.value!,
      maxTemp: maxT.value!,
      minTemp: minT.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
