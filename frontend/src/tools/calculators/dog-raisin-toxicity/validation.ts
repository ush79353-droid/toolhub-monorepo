import { calculateDogRaisinToxicity } from './calculation';
import type {
  DogRaisinToxicityFieldErrors,
  DogRaisinToxicityInput,
  DogRaisinToxicityResult,
} from './types';

export interface DogRaisinToxicityValidation {
  isValid: boolean;
  errors: DogRaisinToxicityFieldErrors;
  result: DogRaisinToxicityResult | null;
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

export function validateDogRaisinToxicityInput(
  input: DogRaisinToxicityInput,
): DogRaisinToxicityValidation {
  const weight = parseNum(input.weightKg);
  if (weight.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (weight.invalid || weight.value === null || !(weight.value > 0)) {
    return {
      isValid: false,
      errors: { weightKg: 'Enter a positive weight in kilograms.' },
      result: null,
    };
  }

  try {
    const result = calculateDogRaisinToxicity({
      weightKg: weight.value,
      raisinSize: input.raisinSize,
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
