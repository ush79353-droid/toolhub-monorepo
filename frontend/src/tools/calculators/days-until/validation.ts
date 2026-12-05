import { calculateDaysUntil, normalizeDate } from './calculation';
import type {
  DaysUntilFieldErrors,
  DaysUntilInput,
  DaysUntilResult,
} from './types';

export function evaluateDaysUntil(input: DaysUntilInput): {
  errors: DaysUntilFieldErrors;
  result: DaysUntilResult | null;
} {
  const errors: DaysUntilFieldErrors = {};
  const fromIso = normalizeDate(input.fromDate);
  const toIso = normalizeDate(input.toDate);

  if (!input.fromDate.trim()) {
    errors.fromDate = 'Enter a From date.';
  } else if (!fromIso) {
    errors.fromDate = 'Enter a valid From date.';
  }

  if (!input.toDate.trim()) {
    errors.toDate = 'Enter a To date.';
  } else if (!toIso) {
    errors.toDate = 'Enter a valid To date.';
  }

  if (Object.keys(errors).length > 0 || !fromIso || !toIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDaysUntil(fromIso, toIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days until for these dates.' },
      result: null,
    };
  }
}
