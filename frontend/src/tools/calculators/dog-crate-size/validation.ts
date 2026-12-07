import { calculateDogCrateSize } from './calculation';
import type {
  DogCrateSizeFieldErrors,
  DogCrateSizeInput,
  DogCrateSizeResult,
} from './types';

export interface DogCrateSizeValidation {
  isValid: boolean;
  errors: DogCrateSizeFieldErrors;
  result: DogCrateSizeResult | null;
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

export function validateDogCrateSizeInput(
  input: DogCrateSizeInput,
): DogCrateSizeValidation {
  const h = parseNum(input.heightCm);
  const l = parseNum(input.lengthCm);
  if (h.blank || l.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogCrateSizeFieldErrors = {};
  if (h.invalid || h.value === null || !(h.value > 0)) {
    errors.heightCm = 'Enter a positive height (cm at the withers).';
  }
  if (l.invalid || l.value === null || !(l.value > 0)) {
    errors.lengthCm = 'Enter a positive length (cm nose to base of tail).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogCrateSize({
      heightCm: h.value!,
      lengthCm: l.value!,
      clearanceId: input.clearanceId,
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
