import { calculateDogSize } from './calculation';
import type {
  DogSizeFieldErrors,
  DogSizeInput,
  DogSizeResult,
} from './types';

export interface DogSizeValidation {
  isValid: boolean;
  errors: DogSizeFieldErrors;
  result: DogSizeResult | null;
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

export function validateDogSizeInput(input: DogSizeInput): DogSizeValidation {
  const age = parseNum(input.ageWeeks);
  const weight = parseNum(input.weightKg);
  if (age.blank || weight.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DogSizeFieldErrors = {};
  if (age.invalid || age.value === null || !(age.value > 0)) {
    errors.ageWeeks = 'Enter a positive age in weeks.';
  }
  if (weight.invalid || weight.value === null || !(weight.value > 0)) {
    errors.weightKg = 'Enter a positive weight in kilograms.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogSize({
      ageWeeks: age.value!,
      weightKg: weight.value!,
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
