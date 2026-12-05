import { calculateTimeToHours } from './calculation';
import type {
  TimeToHoursFieldErrors,
  TimeToHoursInput,
  TimeToHoursResult,
} from './types';

const MAX_HOURS = 1e9;

function parseHours(
  raw: string,
  errors: TimeToHoursFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors.hours = 'Please enter a valid number of hours.';
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors.hours = 'Please enter a valid number of hours.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > MAX_HOURS) {
    errors.hours = 'Please enter a valid number of hours.';
    return null;
  }
  return n;
}

function parseMinSec(
  raw: string,
  key: 'minutes' | 'seconds',
  label: 'Minutes' | 'Seconds',
  errors: TimeToHoursFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '' || !/^\d+$/.test(t)) {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > 59) {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  return n;
}

export function evaluateTimeToHours(input: TimeToHoursInput): {
  errors: TimeToHoursFieldErrors;
  result: TimeToHoursResult | null;
} {
  const errors: TimeToHoursFieldErrors = {};
  const hRaw = input.hours.trim();
  const mRaw = input.minutes.trim();
  const sRaw = input.seconds.trim();

  // All empty → no stale result, no errors (clear / mid-edit blank).
  if (!hRaw && !mRaw && !sRaw) {
    return { errors: {}, result: null };
  }

  const hours = parseHours(input.hours, errors);
  const minutes = parseMinSec(input.minutes, 'minutes', 'Minutes', errors);
  const seconds = parseMinSec(input.seconds, 'seconds', 'Seconds', errors);

  if (hours == null || minutes == null || seconds == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateTimeToHours({ hours, minutes, seconds }),
    };
  } catch {
    return {
      errors: { form: 'Unable to convert the entered time.' },
      result: null,
    };
  }
}
