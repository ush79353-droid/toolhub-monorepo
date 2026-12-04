import { calculateTimeUntil, parseLocalDateTime } from './calculation';
import type {
  TimeUntilFieldErrors,
  TimeUntilInput,
  TimeUntilResult,
} from './types';

export function evaluateTimeUntil(input: TimeUntilInput): {
  errors: TimeUntilFieldErrors;
  result: TimeUntilResult | null;
} {
  const errors: TimeUntilFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw && !toRaw) {
    return { errors: {}, result: null };
  }

  if (!fromRaw) {
    errors.fromIsoLocal = 'Please select a valid starting date and time.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Please select a valid starting date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Please select a valid target date and time.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Please select a valid target date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;
  return { errors, result: calculateTimeUntil(fromMs, toMs) };
}
