import {
  calculateRemainingTime,
  parseLocalDateTime,
} from './calculation';
import type {
  BirthdayCountdownFieldErrors,
  BirthdayCountdownInput,
  BirthdayCountdownResult,
} from './types';

export function evaluateBirthdayCountdown(
  input: BirthdayCountdownInput
): {
  errors: BirthdayCountdownFieldErrors;
  result: BirthdayCountdownResult | null;
} {
  const errors: BirthdayCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw) {
    errors.fromIsoLocal = 'Enter a starting date and time.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Enter a valid starting date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Enter a target birthday date and time.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Enter a valid target date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;
  // Past targets are valid — show expired / Happy Birthday state (not an error).
  return { errors, result: calculateRemainingTime(fromMs, toMs) };
}
