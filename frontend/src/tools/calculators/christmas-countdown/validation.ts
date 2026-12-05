import {
  calculateDaysUntilChristmas,
  normalizeDate,
} from './calculation';
import type {
  ChristmasCountdownFieldErrors,
  ChristmasCountdownInput,
  ChristmasCountdownResult,
} from './types';

export function evaluateChristmasCountdown(
  input: ChristmasCountdownInput
): {
  errors: ChristmasCountdownFieldErrors;
  result: ChristmasCountdownResult | null;
} {
  const errors: ChristmasCountdownFieldErrors = {};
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
      result: calculateDaysUntilChristmas(fromIso),
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days until Christmas.' },
      result: null,
    };
  }
}
