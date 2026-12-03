import { isValidDate } from '../age/calculation';
import { calculateCalendar } from './calculation';
import type {
  CalendarCalculatorInput,
  CalendarCalculatorResult,
  CalendarFieldErrors,
} from './types';
import { MAX_UNIT } from './types';

export function validateStartDate(raw: string): {
  value: string | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please select a valid start date.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please select a valid start date.' };
  }
  return { value: trimmed };
}

export function validateTimeInputs(
  raw: string,
  label: 'years' | 'months' | 'weeks' | 'days'
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return {
      value: null,
      error: `Please enter a valid number of ${label}.`,
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    if (trimmed.includes('.') || trimmed.includes(',')) {
      return { value: null, error: 'Please enter whole numbers only.' };
    }
    if (trimmed.startsWith('-')) {
      return { value: null, error: 'Time values cannot be negative.' };
    }
    return {
      value: null,
      error: `Please enter a valid number of ${label}.`,
    };
  }
  const n = Number(trimmed);
  if (!Number.isSafeInteger(n) || n < 0) {
    return { value: null, error: 'Time values cannot be negative.' };
  }
  if (n > MAX_UNIT) {
    return {
      value: null,
      error: `Please enter a ${label} value of ${MAX_UNIT.toLocaleString('en-US')} or less.`,
    };
  }
  return { value: n };
}

export function evaluateCalendar(input: CalendarCalculatorInput): {
  errors: CalendarFieldErrors;
  result: CalendarCalculatorResult | null;
} {
  const errors: CalendarFieldErrors = {};
  const start = validateStartDate(input.startDate);
  if (start.error) errors.startDate = start.error;

  const years = validateTimeInputs(input.years, 'years');
  if (years.error) errors.years = years.error;
  const months = validateTimeInputs(input.months, 'months');
  if (months.error) errors.months = months.error;
  const weeks = validateTimeInputs(input.weeks, 'weeks');
  if (weeks.error) errors.weeks = weeks.error;
  const days = validateTimeInputs(input.days, 'days');
  if (days.error) errors.days = days.error;

  if (
    Object.keys(errors).length > 0 ||
    start.value == null ||
    years.value == null ||
    months.value == null ||
    weeks.value == null ||
    days.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateCalendar(
        start.value,
        input.operation,
        years.value,
        months.value,
        weeks.value,
        days.value
      ),
    };
  } catch {
    errors.form =
      'The calculated date is outside the supported date range.';
    return { errors, result: null };
  }
}
