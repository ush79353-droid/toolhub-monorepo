import { isValidDate } from '../age/calculation';
import { getDayOfYearResult } from './calculation';
import type {
  DayOfYearFieldErrors,
  DayOfYearInput,
  DayOfYearResult,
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
    return { value: null, error: 'Please enter a valid calendar date.' };
  }
  return { value: trimmed };
}

export function evaluateDayOfYear(input: DayOfYearInput): {
  errors: DayOfYearFieldErrors;
  result: DayOfYearResult | null;
} {
  const errors: DayOfYearFieldErrors = {};
  const date = validateDateField(input.selectedDate);
  if (date.error) errors.selectedDate = date.error;
  if (date.value == null) return { errors, result: null };

  try {
    return { errors, result: getDayOfYearResult(date.value) };
  } catch {
    errors.form = 'The selected date is not supported.';
    return { errors, result: null };
  }
}
