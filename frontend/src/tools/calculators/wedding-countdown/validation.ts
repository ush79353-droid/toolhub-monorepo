import { calculateWeddingCountdown, parseLocalDateTime } from './calculation';
import type {
  WeddingCountdownFieldErrors,
  WeddingCountdownInput,
  WeddingCountdownResult,
} from './types';

export function evaluateWeddingCountdown(input: WeddingCountdownInput): {
  errors: WeddingCountdownFieldErrors;
  result: WeddingCountdownResult | null;
} {
  const errors: WeddingCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw && !toRaw) {
    return { errors: {}, result: null };
  }

  if (!fromRaw) {
    errors.fromIsoLocal = 'Please select a starting date and time.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Please enter a valid date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Please select your wedding date and time.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Please enter a valid date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;
  return { errors, result: calculateWeddingCountdown(fromMs, toMs) };
}
