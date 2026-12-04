import {
  calculateNewYearCountdown,
  parseLocalDateTime,
} from './calculation';
import type {
  NewYearCountdownFieldErrors,
  NewYearCountdownInput,
  NewYearCountdownResult,
} from './types';

export function evaluateNewYearCountdown(input: NewYearCountdownInput): {
  errors: NewYearCountdownFieldErrors;
  result: NewYearCountdownResult | null;
} {
  const errors: NewYearCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();

  if (!fromRaw) {
    return {
      errors: {
        fromIsoLocal: 'Please select a starting date and time.',
      },
      result: null,
    };
  }

  const fromMs = parseLocalDateTime(fromRaw);
  if (fromMs == null) {
    errors.fromIsoLocal = 'Please enter a valid date and time.';
    return { errors, result: null };
  }

  return { errors, result: calculateNewYearCountdown(fromMs) };
}
