import { isValidDate } from '../age/calculation';
import { getDayOfWeekResult } from './calculation';
import type {
  DayOfWeekFieldErrors,
  DayOfWeekInput,
  DayOfWeekResult,
} from './types';

export function validateDateField(raw: string): {
  value: string | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please enter a date.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid Gregorian calendar date.' };
  }
  return { value: trimmed };
}

export function evaluateDayOfWeek(input: DayOfWeekInput): {
  errors: DayOfWeekFieldErrors;
  result: DayOfWeekResult | null;
} {
  const errors: DayOfWeekFieldErrors = {};
  const date = validateDateField(input.selectedDate);
  if (date.error) errors.selectedDate = date.error;
  if (date.value == null) return { errors, result: null };

  try {
    return { errors, result: getDayOfWeekResult(date.value) };
  } catch {
    errors.form = 'The selected date is not supported.';
    return { errors, result: null };
  }
}
