import {
  calculateRetirementCountdown,
  parseLocalDateTime,
} from './calculation';
import type {
  RetirementCountdownFieldErrors,
  RetirementCountdownInput,
  RetirementCountdownResult,
} from './types';

export function evaluateRetirementCountdown(
  input: RetirementCountdownInput
): {
  errors: RetirementCountdownFieldErrors;
  result: RetirementCountdownResult | null;
} {
  const errors: RetirementCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw && !toRaw) {
    return { errors: {}, result: null };
  }

  if (!fromRaw) {
    errors.fromIsoLocal = 'Please select a starting date.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Please enter a valid starting date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Please select your retirement date.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Please enter a valid retirement date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;
  return { errors, result: calculateRetirementCountdown(fromMs, toMs) };
}
