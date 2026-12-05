import { convertClockTimeToDecimal } from './calculation';
import type {
  DecimalTimeFieldErrors,
  DecimalTimeFormInput,
  DecimalTimeResult,
} from './types';

function parseHours(
  raw: string,
  errors: DecimalTimeFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors.hours = 'Please enter valid hours.';
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors.hours = 'Please enter valid hours.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n > 1e9) {
    errors.hours = 'Please enter valid hours.';
    return null;
  }
  return n;
}

function parseMinSec(
  raw: string,
  key: 'minutes' | 'seconds',
  label: string,
  errors: DecimalTimeFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '' || !/^\d+$/.test(t)) {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  const n = Number(t);
  if (n < 0 || n > 59) {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  return n;
}

export function evaluateDecimalTime(input: DecimalTimeFormInput): {
  errors: DecimalTimeFieldErrors;
  result: DecimalTimeResult | null;
} {
  const errors: DecimalTimeFieldErrors = {};
  const hours = parseHours(input.hours, errors);
  const minutes = parseMinSec(input.minutes, 'minutes', 'Minutes', errors);
  const seconds = parseMinSec(input.seconds, 'seconds', 'Seconds', errors);

  if (hours == null || minutes == null || seconds == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: convertClockTimeToDecimal({ hours, minutes, seconds }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Please enter a valid time.',
      },
      result: null,
    };
  }
}
