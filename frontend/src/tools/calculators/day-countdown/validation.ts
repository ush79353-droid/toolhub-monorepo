import { calculateDayCountdown, normalizeDate } from './calculation';
import type {
  DayCountdownFieldErrors,
  DayCountdownInput,
  DayCountdownResult,
} from './types';

export function evaluateDayCountdown(input: DayCountdownInput): {
  errors: DayCountdownFieldErrors;
  result: DayCountdownResult | null;
} {
  const errors: DayCountdownFieldErrors = {};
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
      result: calculateDayCountdown(fromIso, toIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days for these dates.' },
      result: null,
    };
  }
}
