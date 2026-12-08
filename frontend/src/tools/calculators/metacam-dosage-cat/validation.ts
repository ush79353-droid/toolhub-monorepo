import { calculateCatMetacam } from './calculation';
import type {
  CatMetacamFieldErrors,
  CatMetacamInput,
  CatMetacamResult,
} from './types';

export interface CatMetacamValidation {
  isValid: boolean;
  errors: CatMetacamFieldErrors;
  result: CatMetacamResult | null;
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

export function validateCatMetacamInput(
  input: CatMetacamInput,
): CatMetacamValidation {
  const w = parseNum(input.weightKg);
  if (w.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (w.invalid || w.value === null || !(w.value > 0)) {
    return {
      isValid: false,
      errors: { weightKg: 'Enter a positive weight in kg.' },
      result: null,
    };
  }
  try {
    const result = calculateCatMetacam({
      weightKg: w.value,
      indication: input.indication,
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
