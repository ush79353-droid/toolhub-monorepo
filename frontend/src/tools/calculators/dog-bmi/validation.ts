import { calculateDogBmi } from './calculation';
import type {
  DogBmiFieldErrors,
  DogBmiInput,
  DogBmiResult,
} from './types';

export interface DogBmiValidation {
  isValid: boolean;
  errors: DogBmiFieldErrors;
  result: DogBmiResult | null;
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

export function validateDogBmiInput(input: DogBmiInput): DogBmiValidation {
  const h = parseNum(input.heightCm);
  const w = parseNum(input.weightKg);
  if (h.blank || w.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogBmiFieldErrors = {};
  if (h.invalid || h.value === null || !(h.value > 0)) {
    errors.heightCm = 'Enter a positive height (cm at the withers/shoulder).';
  }
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive weight (kg).';
  }
  if (!input.breedId) errors.breedId = 'Select a breed.';
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogBmi({
      breedId: input.breedId,
      heightCm: h.value!,
      weightKg: w.value!,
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
