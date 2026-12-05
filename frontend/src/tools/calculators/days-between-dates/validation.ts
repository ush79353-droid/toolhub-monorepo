import { calculateDaysBetweenDates, normalizeDate } from './calculation';
import type {
  DaysBetweenDatesFieldErrors,
  DaysBetweenDatesInput,
  DaysBetweenDatesResult,
} from './types';

export function evaluateDaysBetweenDates(input: DaysBetweenDatesInput): {
  errors: DaysBetweenDatesFieldErrors;
  result: DaysBetweenDatesResult | null;
} {
  const errors: DaysBetweenDatesFieldErrors = {};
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
      result: calculateDaysBetweenDates(
        fromIso,
        toIso,
        input.includeEndDate,
        input.unit
      ),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate the difference for these dates.' },
      result: null,
    };
  }
}
