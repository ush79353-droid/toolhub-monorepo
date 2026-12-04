import { calculateDateDifference, parseLocalDateTime } from './calculation';
import type {
  DateCountdownFieldErrors,
  DateCountdownInput,
  DateCountdownResult,
} from './types';

export function evaluateDateCountdown(input: DateCountdownInput): {
  errors: DateCountdownFieldErrors;
  result: DateCountdownResult | null;
} {
  const errors: DateCountdownFieldErrors = {};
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
  return { errors, result: calculateDateDifference(fromMs, toMs) };
}
