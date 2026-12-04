import { isValidDate } from '../age/calculation';
import {
  calculateTimeBetweenDates,
  compareCalendarDates,
  normalizeDate,
  validateDateRange,
} from './calculation';
import type {
  TimeBetweenDatesFieldErrors,
  TimeBetweenDatesInput,
  TimeBetweenDatesResult,
} from './types';
import { MAX_EXCLUSIONS } from './types';

export { validateDateRange };

export function validateDateField(
  raw: string,
  label: string
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: `Please select a valid ${label}.` };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter valid calendar dates.' };
  }
  return { value: trimmed };
}

function countFilled(list: readonly string[]): number {
  return list.filter((x) => normalizeDate(x) != null).length;
}

export function evaluateTimeBetweenDates(input: TimeBetweenDatesInput): {
  errors: TimeBetweenDatesFieldErrors;
  result: TimeBetweenDatesResult | null;
} {
  const errors: TimeBetweenDatesFieldErrors = {};
  const from = validateDateField(input.fromDate, 'start date');
  if (from.error) errors.fromDate = from.error;
  const to = validateDateField(input.toDate, 'end date');
  if (to.error) errors.toDate = to.error;

  if (countFilled(input.holidays) > MAX_EXCLUSIONS) {
    errors.holidays = `Please enter at most ${MAX_EXCLUSIONS} holidays.`;
  }
  if (countFilled(input.customExcludedDates) > MAX_EXCLUSIONS) {
    errors.customExcludedDates = `Please enter at most ${MAX_EXCLUSIONS} custom dates.`;
  }

  if (
    from.value != null &&
    to.value != null &&
    compareCalendarDates(to.value, from.value) < 0
  ) {
    errors.toDate = 'The end date must be on or after the start date.';
  }

  if (
    Object.keys(errors).length > 0 ||
    from.value == null ||
    to.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateTimeBetweenDates(
        from.value,
        to.value,
        input.includeEndDate,
        input.unit,
        input.workingUnit,
        input.workingDays,
        input.excludeWeekends,
        input.excludeHolidays,
        input.holidays,
        input.customExcludedDates
      ),
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'The selected date range is not supported.';
    errors.form = message;
    return { errors, result: null };
  }
}
