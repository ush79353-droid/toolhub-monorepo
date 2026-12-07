import {
  calculateCephalexinForDogs,
  weightToKg,
} from './calculation';
import type {
  CephalexinForDogsFieldErrors,
  CephalexinForDogsInput,
  CephalexinForDogsResult,
} from './types';

export interface CephalexinForDogsValidation {
  isValid: boolean;
  errors: CephalexinForDogsFieldErrors;
  result: CephalexinForDogsResult | null;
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

export function validateCephalexinForDogsInput(
  input: CephalexinForDogsInput,
): CephalexinForDogsValidation {
  const weight = parseNum(input.weight);
  if (weight.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CephalexinForDogsFieldErrors = {};
  if (weight.invalid || weight.value === null || !(weight.value > 0)) {
    errors.weight = 'Enter a positive dog weight.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCephalexinForDogs({
      weightKg: weightToKg(weight.value!, input.weightUnit),
      drugType: input.drugType,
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
