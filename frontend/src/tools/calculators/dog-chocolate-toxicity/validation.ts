import { calculateDogChocolateToxicity } from './calculation';
import type {
  DogChocolateToxicityFieldErrors,
  DogChocolateToxicityInput,
  DogChocolateToxicityResult,
} from './types';

export interface DogChocolateToxicityValidation {
  isValid: boolean;
  errors: DogChocolateToxicityFieldErrors;
  result: DogChocolateToxicityResult | null;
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

export function validateDogChocolateToxicityInput(
  input: DogChocolateToxicityInput,
): DogChocolateToxicityValidation {
  const w = parseNum(input.weightKg);
  const a = parseNum(input.amountGrams);
  if (w.blank || a.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogChocolateToxicityFieldErrors = {};
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive dog weight (kg).';
  }
  if (a.invalid || a.value === null || !(a.value > 0)) {
    errors.amountGrams = 'Enter a positive amount eaten (g).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogChocolateToxicity({
      weightKg: w.value!,
      chocolateTypeId: input.chocolateTypeId,
      amountGrams: a.value!,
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
