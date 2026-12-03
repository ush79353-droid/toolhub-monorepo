import { isValidDate } from '../age/calculation';
import { getDateToDateResult } from './calculation';
import type {
  DateToDateFieldErrors,
  DateToDateInput,
  DateToDateResult,
} from './types';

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

export function evaluateDateToDate(input: DateToDateInput): {
  errors: DateToDateFieldErrors;
  result: DateToDateResult | null;
} {
  const errors: DateToDateFieldErrors = {};
  const start = validateDateField(input.startDate, 'start date');
  if (start.error) errors.startDate = start.error;
  const end = validateDateField(input.endDate, 'end date');
  if (end.error) errors.endDate = end.error;

  if (
    Object.keys(errors).length > 0 ||
    start.value == null ||
    end.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: getDateToDateResult(
        start.value,
        end.value,
        input.includeEndDate
      ),
    };
  } catch {
    errors.form = 'The selected date range is not supported.';
    return { errors, result: null };
  }
}
