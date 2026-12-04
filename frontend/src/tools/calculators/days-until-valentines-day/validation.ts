import {
  calculateDaysUntilValentinesDay,
  normalizeDate,
} from './calculation';
import type {
  DaysUntilValentinesDayFieldErrors,
  DaysUntilValentinesDayInput,
  DaysUntilValentinesDayResult,
} from './types';

export function evaluateDaysUntilValentinesDay(
  input: DaysUntilValentinesDayInput
): {
  errors: DaysUntilValentinesDayFieldErrors;
  result: DaysUntilValentinesDayResult | null;
} {
  const errors: DaysUntilValentinesDayFieldErrors = {};
  const fromIso = normalizeDate(input.fromDate);

  if (!input.fromDate.trim()) {
    errors.fromDate = 'Enter a From date.';
  } else if (!fromIso) {
    errors.fromDate = 'Enter a valid From date.';
  }

  if (Object.keys(errors).length > 0 || !fromIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDaysUntilValentinesDay(fromIso),
    };
  } catch {
    return {
      errors: { form: "Could not calculate days until Valentine's Day." },
      result: null,
    };
  }
}
