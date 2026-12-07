import { calculateDogHarnessSize } from './calculation';
import type {
  DogHarnessSizeFieldErrors,
  DogHarnessSizeInput,
  DogHarnessSizeResult,
} from './types';

export interface DogHarnessSizeValidation {
  isValid: boolean;
  errors: DogHarnessSizeFieldErrors;
  result: DogHarnessSizeResult | null;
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

export function validateDogHarnessSizeInput(
  input: DogHarnessSizeInput,
): DogHarnessSizeValidation {
  const w = parseNum(input.weightKg);
  const g = parseNum(input.girthCm);
  if (w.blank || g.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogHarnessSizeFieldErrors = {};
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive weight (kg).';
  }
  if (g.invalid || g.value === null || !(g.value > 0)) {
    errors.girthCm = 'Enter a positive chest girth (cm).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogHarnessSize({
      weightKg: w.value!,
      girthCm: g.value!,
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
