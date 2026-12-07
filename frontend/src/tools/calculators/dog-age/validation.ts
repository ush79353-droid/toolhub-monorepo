import { calculateDogAge } from './calculation';
import type {
  DogAgeFieldErrors,
  DogAgeInput,
  DogAgeResult,
} from './types';

export interface DogAgeValidation {
  isValid: boolean;
  errors: DogAgeFieldErrors;
  result: DogAgeResult | null;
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

export function validateDogAgeInput(input: DogAgeInput): DogAgeValidation {
  const v = parseNum(input.value);
  if (v.blank) return { isValid: false, errors: {}, result: null };

  if (v.invalid || v.value === null || v.value < 0) {
    return {
      isValid: false,
      errors: { value: 'Enter a non-negative age in years.' },
      result: null,
    };
  }

  try {
    const result = calculateDogAge({
      breed: input.breed,
      size: input.size,
      direction: input.direction,
      value: v.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        value: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
