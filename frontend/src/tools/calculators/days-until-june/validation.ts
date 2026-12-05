import { calculateDaysUntilJune, normalizeDate } from './calculation';
import type {
  DaysUntilJuneFieldErrors,
  DaysUntilJuneInput,
  DaysUntilJuneResult,
} from './types';

export function evaluateDaysUntilJune(input: DaysUntilJuneInput): {
  errors: DaysUntilJuneFieldErrors;
  result: DaysUntilJuneResult | null;
} {
  const errors: DaysUntilJuneFieldErrors = {};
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
      result: calculateDaysUntilJune(fromIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days until June.' },
      result: null,
    };
  }
}
