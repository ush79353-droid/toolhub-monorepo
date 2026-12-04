import {
  calculateCalendarCountdown,
  normalizeDate,
} from './calculation';
import type {
  CalendarCountdownFieldErrors,
  CalendarCountdownInput,
  CalendarCountdownResult,
} from './types';

export function evaluateCalendarCountdown(input: CalendarCountdownInput): {
  errors: CalendarCountdownFieldErrors;
  result: CalendarCountdownResult | null;
} {
  const errors: CalendarCountdownFieldErrors = {};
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
      result: calculateCalendarCountdown(fromIso, toIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate calendar days for these dates.' },
      result: null,
    };
  }
}
