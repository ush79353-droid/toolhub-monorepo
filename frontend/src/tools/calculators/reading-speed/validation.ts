import { calculateReadingSpeed } from './calculation';
import type {
  ReadingSpeedFieldErrors,
  ReadingSpeedInput,
  ReadingSpeedResult,
} from './types';

function parseNonNeg(
  raw: string,
  allowEmptyAsZero: boolean
): { ok: true; value: number } | { ok: false } {
  const t = raw.trim();
  if (!t) {
    if (allowEmptyAsZero) return { ok: true, value: 0 };
    return { ok: false };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return { ok: false };
  return { ok: true, value: n };
}

function parsePositiveInt(
  raw: string
): { ok: true; value: number } | { ok: false } {
  const t = raw.trim();
  if (!t) return { ok: false };
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) {
    return { ok: false };
  }
  return { ok: true, value: n };
}

export function evaluateReadingSpeed(input: ReadingSpeedInput): {
  errors: ReadingSpeedFieldErrors;
  result: ReadingSpeedResult | null;
} {
  const errors: ReadingSpeedFieldErrors = {};

  const dailyH = parseNonNeg(input.dailyHours, true);
  const dailyM = parseNonNeg(input.dailyMinutes, true);
  if (!dailyH.ok || !dailyM.ok) {
    errors.dailyTime = 'Please enter a valid daily reading time.';
  } else if (dailyH.value * 60 + dailyM.value <= 0) {
    errors.dailyTime = 'Reading time must be greater than zero.';
  }

  const sessionH = parseNonNeg(input.sessionHours, true);
  const sessionM = parseNonNeg(input.sessionMinutes, true);
  if (!sessionH.ok || !sessionM.ok) {
    errors.sessionTime = 'Please enter a valid reading-session duration.';
  } else if (sessionH.value * 60 + sessionM.value <= 0) {
    errors.sessionTime = 'Please enter a valid reading-session duration.';
  }

  const avgRaw =
    input.method === 'page'
      ? input.averagePagesPerBook
      : input.averageWordsPerBook;
  const avg = parsePositiveInt(avgRaw);
  if (!avg.ok) {
    errors.averageBookLength = 'Please enter a valid average book length.';
  }

  const amount = parsePositiveInt(input.amountRead);
  if (!amount.ok) {
    errors.amountRead =
      input.method === 'page'
        ? 'Please enter the number of pages read.'
        : 'Please enter the number of words read.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors: {},
      result: calculateReadingSpeed({
        dailyHours: (dailyH as { ok: true; value: number }).value,
        dailyMinutes: (dailyM as { ok: true; value: number }).value,
        sessionHours: (sessionH as { ok: true; value: number }).value,
        sessionMinutes: (sessionM as { ok: true; value: number }).value,
        method: input.method,
        averageBookLength: (avg as { ok: true; value: number }).value,
        amountRead: (amount as { ok: true; value: number }).value,
        pageSpeedUnit: input.pageSpeedUnit,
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
