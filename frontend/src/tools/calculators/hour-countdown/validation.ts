import { calculateHourCountdown, parseLocalDateTime } from './calculation';
import type {
  HourCountdownFieldErrors,
  HourCountdownInput,
  HourCountdownResult,
} from './types';

export function evaluateHourCountdown(input: HourCountdownInput): {
  errors: HourCountdownFieldErrors;
  result: HourCountdownResult | null;
} {
  const errors: HourCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw && !toRaw) {
    return { errors: {}, result: null };
  }

  if (!fromRaw) {
    errors.fromIsoLocal = 'Enter a starting date and time.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Enter a valid starting date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Enter a target date and time.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Enter a valid target date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;

  if (toMs < fromMs) {
    return {
      errors: {
        toIsoLocal:
          'Ending date and time must be later than the starting date and time (or equal for zero hours).',
      },
      result: null,
    };
  }

  return { errors, result: calculateHourCountdown(fromMs, toMs) };
}
