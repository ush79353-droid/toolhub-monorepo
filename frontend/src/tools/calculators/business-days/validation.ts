import { compareCalendarDates, isValidDate } from '../age/calculation';
import { calculateBusinessDays, normalizeDate } from './calculation';
import type {
  BusinessDaysFieldErrors,
  BusinessDaysInput,
  BusinessDaysResult,
} from './types';
import { MAX_HOLIDAYS } from './types';

export function validateStartDate(raw: string): {
  value: string | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { value: null, error: 'Please select a start date.' };
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid date.' };
  }
  return { value: trimmed };
}

export function validateEndDate(
  raw: string,
  startIso: string | null
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { value: null, error: 'Please select an end date.' };
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid date.' };
  }
  if (startIso && compareCalendarDates(trimmed, startIso) < 0) {
    return {
      value: null,
      error: 'End date cannot be earlier than start date.',
    };
  }
  return { value: trimmed };
}

export function validateHolidayDate(raw: string): {
  value: string | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { value: null };
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid holiday date.' };
  }
  return { value: trimmed };
}

export function validateDateRange(
  startIso: string,
  endIso: string
): string | undefined {
  if (compareCalendarDates(endIso, startIso) < 0) {
    return 'End date cannot be earlier than start date.';
  }
  return undefined;
}

export function evaluateBusinessDays(input: BusinessDaysInput): {
  errors: BusinessDaysFieldErrors;
  result: BusinessDaysResult | null;
} {
  const errors: BusinessDaysFieldErrors = {};
  const start = validateStartDate(input.startDate);
  if (start.error) errors.startDate = start.error;

  const end = validateEndDate(input.endDate, start.value);
  if (end.error) errors.endDate = end.error;

  if (input.holidays.length > MAX_HOLIDAYS) {
    errors.holidays = `You can add a maximum of ${MAX_HOLIDAYS} holidays.`;
  }

  for (const h of input.holidays) {
    if (!h.trim()) continue;
    const v = validateHolidayDate(h);
    if (v.error) {
      errors.holidays = v.error;
      break;
    }
  }

  if (Object.keys(errors).length > 0 || start.value == null || end.value == null) {
    return { errors, result: null };
  }

  const rangeErr = validateDateRange(start.value, end.value);
  if (rangeErr) {
    errors.endDate = rangeErr;
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateBusinessDays(
        start.value,
        end.value,
        input.includeEndDate,
        input.mode,
        input.holidays.map((h) => normalizeDate(h) ?? '').filter(Boolean)
      ),
    };
  } catch {
    errors.form = 'Please enter a valid date.';
    return { errors, result: null };
  }
}
