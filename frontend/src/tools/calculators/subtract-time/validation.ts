import { subtractTime, validateTimeInput } from './calculation';
import type {
  SubtractTimeFieldErrors,
  SubtractTimeInput,
  TimeDifferenceResult,
  TimeInput,
} from './types';

function parseHours(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') {
    return { ok: false, message: `${label} is required.` };
  }
  if (!/^\d+$/.test(t)) {
    return { ok: false, message: `${label} must be a whole number ≥ 0.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 1e9) {
    return { ok: false, message: `${label} must be a finite non-negative integer.` };
  }
  return { ok: true, value: n };
}

function parseMinSec(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') {
    return { ok: false, message: `${label} is required.` };
  }
  if (!/^\d+$/.test(t)) {
    return { ok: false, message: `${label} must be a whole number 0–59.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 59) {
    return { ok: false, message: `${label} must be an integer from 0 to 59.` };
  }
  return { ok: true, value: n };
}

export function validateSubtractTimeForm(
  input: SubtractTimeInput
): SubtractTimeFieldErrors {
  const errors: SubtractTimeFieldErrors = {};

  const h1 = parseHours(input.t1Hours, 'Time 1 hours');
  const m1 = parseMinSec(input.t1Minutes, 'Time 1 minutes');
  const s1 = parseMinSec(input.t1Seconds, 'Time 1 seconds');
  const h2 = parseHours(input.t2Hours, 'Time 2 hours');
  const m2 = parseMinSec(input.t2Minutes, 'Time 2 minutes');
  const s2 = parseMinSec(input.t2Seconds, 'Time 2 seconds');

  if (!h1.ok) errors.t1Hours = h1.message;
  if (!m1.ok) errors.t1Minutes = m1.message;
  if (!s1.ok) errors.t1Seconds = s1.message;
  if (!h2.ok) errors.t2Hours = h2.message;
  if (!m2.ok) errors.t2Minutes = m2.message;
  if (!s2.ok) errors.t2Seconds = s2.message;

  return errors;
}

export function hasFieldErrors(errors: SubtractTimeFieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function evaluateSubtractTime(input: SubtractTimeInput): {
  errors: SubtractTimeFieldErrors;
  result: TimeDifferenceResult | null;
} {
  const allEmpty = [
    input.t1Hours,
    input.t1Minutes,
    input.t1Seconds,
    input.t2Hours,
    input.t2Minutes,
    input.t2Seconds,
  ].every((v) => v.trim() === '');

  if (allEmpty) {
    return { errors: {}, result: null };
  }

  const errors = validateSubtractTimeForm(input);
  if (hasFieldErrors(errors)) {
    return { errors, result: null };
  }

  const time1: TimeInput = {
    hours: Number(input.t1Hours.trim()),
    minutes: Number(input.t1Minutes.trim()),
    seconds: Number(input.t1Seconds.trim()),
  };
  const time2: TimeInput = {
    hours: Number(input.t2Hours.trim()),
    minutes: Number(input.t2Minutes.trim()),
    seconds: Number(input.t2Seconds.trim()),
  };

  if (!validateTimeInput(time1) || !validateTimeInput(time2)) {
    return {
      errors: { form: 'Enter valid hours (≥0) and minutes/seconds (0–59).' },
      result: null,
    };
  }

  try {
    return { errors: {}, result: subtractTime(time1, time2) };
  } catch {
    return {
      errors: { form: 'Unable to subtract these durations.' },
      result: null,
    };
  }
}
