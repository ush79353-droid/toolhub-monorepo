import {
  calculateDecimalToHours,
  calculateHoursToDecimal,
} from './calculation';
import type {
  HoursToDecimalFieldErrors,
  HoursToDecimalInput,
  HoursToDecimalResult,
} from './types';

function parseClockHours(
  raw: string,
  errors: HoursToDecimalFieldErrors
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
  errors: HoursToDecimalFieldErrors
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

function parseDecimal(
  raw: string,
  key: 'decimalHours' | 'decimalMinutes' | 'decimalSeconds',
  label: string,
  errors: HoursToDecimalFieldErrors
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  if (/infinity|nan/i.test(t)) {
    errors[key] = `Enter a valid ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 1e12) {
    errors[key] = `Enter a valid non-negative ${label}.`;
    return null;
  }
  return n;
}

export function evaluateHoursToDecimal(input: HoursToDecimalInput): {
  errors: HoursToDecimalFieldErrors;
  result: HoursToDecimalResult | null;
} {
  const errors: HoursToDecimalFieldErrors = {};

  if (input.mode === 'hours-to-decimal') {
    const hours = parseClockHours(input.hours, errors);
    const minutes = parseMinSec(input.minutes, 'minutes', 'Minutes', errors);
    const seconds = parseMinSec(input.seconds, 'seconds', 'Seconds', errors);
    if (hours == null || minutes == null || seconds == null) {
      return { errors, result: null };
    }
    try {
      return {
        errors,
        result: calculateHoursToDecimal(hours, minutes, seconds),
      };
    } catch (e) {
      return {
        errors: {
          form: e instanceof Error ? e.message : 'Invalid clock time.',
        },
        result: null,
      };
    }
  }

  const field = input.lastDecimalField;
  const raw =
    field === 'decimalHours'
      ? input.decimalHours
      : field === 'decimalMinutes'
        ? input.decimalMinutes
        : input.decimalSeconds;
  const label =
    field === 'decimalHours'
      ? 'decimal hours'
      : field === 'decimalMinutes'
        ? 'decimal minutes'
        : 'decimal seconds';
  const value = parseDecimal(raw, field, label, errors);
  if (value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDecimalToHours(value, field),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Invalid decimal value.',
      },
      result: null,
    };
  }
}
