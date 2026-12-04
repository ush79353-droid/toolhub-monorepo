import { calculateCountdown, parseLocalDateTime } from './calculation';
import type {
  CountdownFieldErrors,
  CountdownInput,
  CountdownResult,
} from './types';

export function evaluateCountdown(input: CountdownInput): {
  errors: CountdownFieldErrors;
  result: CountdownResult | null;
} {
  const errors: CountdownFieldErrors = {};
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
          'Target must be later than the starting date and time (or equal for a zero countdown).',
      },
      result: null,
    };
  }

  return { errors, result: calculateCountdown(fromMs, toMs) };
}
