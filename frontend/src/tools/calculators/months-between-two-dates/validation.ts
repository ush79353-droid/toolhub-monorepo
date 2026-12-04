import {
  calculateMonthsBetweenTwoDates,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import type {
  MonthsBetweenTwoDatesFieldErrors,
  MonthsBetweenTwoDatesInput,
  MonthsBetweenTwoDatesResult,
} from './types';

export function evaluateMonthsBetweenTwoDates(
  input: MonthsBetweenTwoDatesInput
): {
  errors: MonthsBetweenTwoDatesFieldErrors;
  result: MonthsBetweenTwoDatesResult | null;
} {
  const errors: MonthsBetweenTwoDatesFieldErrors = {};
  const fromIso = normalizeDate(input.fromDate);
  const toIso = normalizeDate(input.toDate);

  if (!input.fromDate.trim()) {
    errors.fromDate = 'Please select a valid start date.';
  } else if (!fromIso) {
    errors.fromDate = 'Please select a valid start date.';
  }

  if (!input.toDate.trim()) {
    errors.toDate = 'Please select a valid end date.';
  } else if (!toIso) {
    errors.toDate = 'Please select a valid end date.';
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
      result: calculateMonthsBetweenTwoDates(
        fromIso,
        toIso,
        input.includeEndDate
      ),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate months between these dates.' },
      result: null,
    };
  }
}
