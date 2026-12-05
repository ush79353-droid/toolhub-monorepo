import { generateEasterResult } from './calculation';
import { MAX_YEAR, MIN_YEAR } from './types';
import type {
  EasterFieldErrors,
  EasterInput,
  EasterResult,
} from './types';

export function evaluateEaster(input: EasterInput): {
  errors: EasterFieldErrors;
  result: EasterResult | null;
} {
  const errors: EasterFieldErrors = {};
  const raw = input.year.trim();

  if (raw === '') {
    errors.year = 'Please enter a calendar year.';
    return { errors, result: null };
  }

  if (!/^-?\d+$/.test(raw)) {
    errors.year = 'Enter a whole-number year (no decimals).';
    return { errors, result: null };
  }

  const year = Number(raw);
  if (!Number.isInteger(year)) {
    errors.year = 'Enter a whole-number year.';
    return { errors, result: null };
  }
  if (year < 0) {
    errors.year = 'Year cannot be negative.';
    return { errors, result: null };
  }
  if (year < MIN_YEAR || year > MAX_YEAR) {
    errors.year = `Supported years are ${MIN_YEAR}–${MAX_YEAR} (Gregorian computus).`;
    return { errors, result: null };
  }

  try {
    return { errors, result: generateEasterResult(year) };
  } catch {
    return {
      errors: { form: 'Unable to calculate Easter for that year.' },
      result: null,
    };
  }
}
