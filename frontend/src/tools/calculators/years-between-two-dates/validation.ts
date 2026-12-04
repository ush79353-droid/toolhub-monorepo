import {
  calculateYearsBetweenTwoDates,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import type {
  YearsBetweenTwoDatesFieldErrors,
  YearsBetweenTwoDatesInput,
  YearsBetweenTwoDatesResult,
} from './types';

export function evaluateYearsBetweenTwoDates(
  input: YearsBetweenTwoDatesInput
): {
  errors: YearsBetweenTwoDatesFieldErrors;
  result: YearsBetweenTwoDatesResult | null;
} {
  const errors: YearsBetweenTwoDatesFieldErrors = {};
  const fromIso = normalizeDate(input.fromDate);
  const toIso = normalizeDate(input.toDate);

  if (!input.fromDate.trim()) {
    errors.fromDate = 'Please select a starting date.';
  } else if (!fromIso) {
    errors.fromDate = 'Please enter a valid date.';
  }

  if (!input.toDate.trim()) {
    errors.toDate = 'Please select an ending date.';
  } else if (!toIso) {
    errors.toDate = 'Please enter a valid date.';
  }

  if (
    !errors.fromDate &&
    !errors.toDate &&
    fromIso &&
    toIso &&
    compareCalendarDates(toIso, fromIso) < 0
  ) {
    errors.toDate = 'End date must not be earlier than start date.';
  }

  if (Object.keys(errors).length > 0 || !fromIso || !toIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateYearsBetweenTwoDates(
        fromIso,
        toIso,
        input.includeEndDate
      ),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate years between these dates.' },
      result: null,
    };
  }
}
