import { isValidDate } from '../age/calculation';
import { getDayCounterResult, normalizeDate } from './calculation';
import type {
  DayCounterFieldErrors,
  DayCounterInput,
  DayCounterResult,
} from './types';
import { MAX_EXCLUSIONS } from './types';

export function validateDateField(
  raw: string,
  label: string
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: `Please enter a ${label}.` };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid calendar date.' };
  }
  return { value: trimmed };
}

function countFilled(list: readonly string[]): number {
  return list.filter((x) => normalizeDate(x) != null).length;
}

export function evaluateDayCounter(input: DayCounterInput): {
  errors: DayCounterFieldErrors;
  result: DayCounterResult | null;
} {
  const errors: DayCounterFieldErrors = {};
  const from = validateDateField(input.fromDate, 'from date');
  if (from.error) errors.fromDate = from.error;
  const to = validateDateField(input.toDate, 'to date');
  if (to.error) errors.toDate = to.error;

  if (countFilled(input.holidays) > MAX_EXCLUSIONS) {
    errors.holidays = `Please enter at most ${MAX_EXCLUSIONS} holidays.`;
  }
  if (countFilled(input.customExcludedDates) > MAX_EXCLUSIONS) {
    errors.customExcludedDates = `Please enter at most ${MAX_EXCLUSIONS} custom dates.`;
  }

  if (
    Object.keys(errors).length > 0 ||
    from.value == null ||
    to.value == null
  ) {
    return { errors, result: null };
  }

  if (input.workingDays.length === 0 && !input.excludeWeekends) {
    // allow empty working days — result will be 0 working days
  }

  try {
    return {
      errors,
      result: getDayCounterResult(
        from.value,
        to.value,
        input.includeEndDate,
        input.unit,
        input.workingDays,
        input.excludeWeekends,
        input.excludeHolidays,
        input.holidays,
        input.customExcludedDates
      ),
    };
  } catch {
    errors.form = 'The selected date range is not supported.';
    return { errors, result: null };
  }
}
