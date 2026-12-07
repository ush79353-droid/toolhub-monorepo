import { calculateAlleleFrequency } from './calculation';
import type {
  AlleleFrequencyFieldErrors,
  AlleleFrequencyInput,
  AlleleFrequencyResult,
} from './types';

export interface AlleleFrequencyValidation {
  isValid: boolean;
  errors: AlleleFrequencyFieldErrors;
  result: AlleleFrequencyResult | null;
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

export function validateAlleleFrequencyInput(
  input: AlleleFrequencyInput,
): AlleleFrequencyValidation {
  const occurrence = parseNum(input.occurrence);
  if (occurrence.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AlleleFrequencyFieldErrors = {};
  if (occurrence.invalid || occurrence.value === null) {
    errors.occurrence = 'Enter a valid number.';
  } else if (input.mode === 'proportion') {
    if (!(occurrence.value > 1)) {
      errors.occurrence = 'Enter N greater than 1 for “1 in N”.';
    }
  } else if (occurrence.value < 0 || occurrence.value > 100) {
    errors.occurrence = 'Enter a percentage from 0 to 100.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAlleleFrequency({
      occurrence: occurrence.value!,
      mode: input.mode,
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
