import { calculateDogOnionToxicity } from './calculation';
import type {
  DogOnionToxicityFieldErrors,
  DogOnionToxicityInput,
  DogOnionToxicityResult,
} from './types';

export interface DogOnionToxicityValidation {
  isValid: boolean;
  errors: DogOnionToxicityFieldErrors;
  result: DogOnionToxicityResult | null;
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

export function validateDogOnionToxicityInput(
  input: DogOnionToxicityInput,
): DogOnionToxicityValidation {
  const weight = parseNum(input.weightKg);
  const consumed = parseNum(input.consumedGrams);

  if (weight.blank || consumed.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DogOnionToxicityFieldErrors = {};
  if (weight.invalid || weight.value === null || !(weight.value > 0)) {
    errors.weightKg = "Dog weight must be greater than 0.";
  }
  if (consumed.invalid || consumed.value === null || consumed.value < 0) {
    errors.consumedGrams = 'Consumed amount cannot be negative.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogOnionToxicity({
      weightKg: weight.value!,
      consumedGrams: consumed.value!,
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
