import { calculateGlycemicLoad, roundGl } from './calculation';
import type {
  GlycemicLoadFieldErrors,
  GlycemicLoadInput,
  GlycemicLoadResult,
} from './types';

export interface GlycemicLoadValidation {
  isValid: boolean;
  errors: GlycemicLoadFieldErrors;
  result: GlycemicLoadResult | null;
  synced: Partial<Pick<GlycemicLoadInput, 'gl'>>;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateGlycemicLoadInput(
  input: GlycemicLoadInput,
): GlycemicLoadValidation {
  const errors: GlycemicLoadFieldErrors = {};
  const gi = parseNumber(input.gi);
  const carbs = parseNumber(input.carbsGrams);

  if (gi.blank && carbs.blank) {
    return { isValid: false, errors: {}, result: null, synced: { gl: '' } };
  }

  if (gi.blank || gi.invalid || gi.value === null) {
    errors.gi = 'Enter a valid glycemic index.';
  } else if (gi.value < 0 || gi.value > 250) {
    errors.gi = 'GI should be between 0 and 250.';
  }

  if (carbs.blank || carbs.invalid || carbs.value === null) {
    errors.carbsGrams = 'Enter available carbohydrate grams (≥ 0).';
  } else if (carbs.value < 0 || carbs.value > 500) {
    errors.carbsGrams = 'Carbohydrate grams look out of range.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, synced: {} };
  }

  const result = calculateGlycemicLoad({
    gi: gi.value!,
    carbsGrams: carbs.value!,
  });
  return {
    isValid: true,
    errors: {},
    result,
    synced: { gl: roundGl(result.gl).toFixed(1) },
  };
}
