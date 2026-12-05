import { calculateReadingTime } from './calculation';
import type {
  ReadingTimeFieldErrors,
  ReadingTimeInput,
  ReadingTimeResult,
} from './types';

function parsePositive(
  raw: string,
  allowDecimal: boolean
): { ok: true; value: number } | { ok: false; reason: 'empty' | 'invalid' | 'zero' } {
  const t = raw.trim();
  if (!t) return { ok: false, reason: 'empty' };
  const n = Number(t);
  if (!Number.isFinite(n)) return { ok: false, reason: 'invalid' };
  if (n <= 0) return { ok: false, reason: 'zero' };
  if (!allowDecimal && !Number.isInteger(n)) {
    return { ok: false, reason: 'invalid' };
  }
  return { ok: true, value: n };
}

export function evaluateReadingTime(input: ReadingTimeInput): {
  errors: ReadingTimeFieldErrors;
  result: ReadingTimeResult | null;
} {
  const errors: ReadingTimeFieldErrors = {};

  const speed = parsePositive(input.readingSpeed, true);
  if (!speed.ok) {
    errors.readingSpeed =
      speed.reason === 'empty'
        ? 'Please enter a valid reading speed.'
        : 'Reading speed must be greater than zero.';
  }

  const pages = parsePositive(input.bookLength, false);
  if (!pages.ok) {
    errors.bookLength =
      pages.reason === 'empty'
        ? "Please enter the book's length in pages."
        : 'Book length must be a positive number.';
  }

  const hours = parsePositive(input.dailyReadingHours, true);
  const mins = parsePositive(input.dailyReadingMinutes, true);

  if (!hours.ok && !mins.ok) {
    errors.dailyReadingHours = 'Please enter your daily reading time.';
    errors.dailyReadingMinutes = 'Daily reading time must be greater than zero.';
  } else if (!hours.ok) {
    errors.dailyReadingHours =
      hours.reason === 'zero'
        ? 'Daily reading time must be greater than zero.'
        : 'Please enter your daily reading time.';
  } else if (!mins.ok) {
    errors.dailyReadingMinutes =
      mins.reason === 'zero'
        ? 'Daily reading time must be greater than zero.'
        : 'Please enter your daily reading time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const dailyMinutes = (mins as { ok: true; value: number }).value;

  try {
    return {
      errors: {},
      result: calculateReadingTime({
        readingSpeed: (speed as { ok: true; value: number }).value,
        readingSpeedUnit: input.readingSpeedUnit,
        bookLength: (pages as { ok: true; value: number }).value,
        dailyReadingMinutes: dailyMinutes,
      }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
