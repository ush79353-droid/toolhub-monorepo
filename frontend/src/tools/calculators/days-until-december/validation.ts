import {
  calculateDaysUntilDecember,
  normalizeDate,
} from './calculation';
import type {
  DaysUntilDecemberFieldErrors,
  DaysUntilDecemberInput,
  DaysUntilDecemberResult,
} from './types';

export function evaluateDaysUntilDecember(input: DaysUntilDecemberInput): {
  errors: DaysUntilDecemberFieldErrors;
  result: DaysUntilDecemberResult | null;
} {
  const errors: DaysUntilDecemberFieldErrors = {};
  const fromIso = normalizeDate(input.fromDate);

  if (!input.fromDate.trim()) {
    errors.fromDate = 'Enter a From date.';
  } else if (!fromIso) {
    errors.fromDate = 'Enter a valid From date.';
  }

  if (Object.keys(errors).length > 0 || !fromIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDaysUntilDecember(fromIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days until December.' },
      result: null,
    };
  }
}
