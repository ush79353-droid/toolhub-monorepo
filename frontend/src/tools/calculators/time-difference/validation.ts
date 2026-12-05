import {
  calculateClockTimeDifference,
  calculateDateTimeDifference,
  calculateSignedTimeDifference,
  calculateTimeDifference,
} from './calculation';
import type {
  TimeDifferenceFieldErrors,
  TimeDifferenceInput,
  TimeDifferenceResult,
  TimeDuration,
} from './types';

function parseHours(
  raw: string,
  key: string,
  errors: TimeDifferenceFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = 'Please enter a valid hour.';
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = 'Hours must be a whole number ≥ 0.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n > 1e9) {
    errors[key] = 'Hours out of range.';
    return null;
  }
  return n;
}

function parseMinSec(
  raw: string,
  key: string,
  label: string,
  errors: TimeDifferenceFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = `${label} must be between 0 and 59.`;
    return null;
  }
  const n = Number(t);
  if (n < 0 || n > 59) {
    errors[key] =
      label === 'Minutes'
        ? 'Minutes must be between 0 and 59.'
        : 'Seconds must be between 0 and 59.';
    return null;
  }
  return n;
}

function parseDuration(
  h: string,
  m: string,
  s: string,
  prefix: string,
  errors: TimeDifferenceFieldErrors
): TimeDuration | null {
  const hours = parseHours(h, `${prefix}h`, errors);
  const minutes = parseMinSec(m, `${prefix}m`, 'Minutes', errors);
  const seconds = parseMinSec(s, `${prefix}s`, 'Seconds', errors);
  if (hours == null || minutes == null || seconds == null) return null;
  return { hours, minutes, seconds };
}

export function evaluateTimeDifference(input: TimeDifferenceInput): {
  errors: TimeDifferenceFieldErrors;
  result: TimeDifferenceResult | null;
} {
  const errors: TimeDifferenceFieldErrors = {};

  try {
    switch (input.mode) {
      case 'absolute':
      case 'signed': {
        const t1 = parseDuration(
          input.t1h,
          input.t1m,
          input.t1s,
          't1',
          errors
        );
        const t2 = parseDuration(
          input.t2h,
          input.t2m,
          input.t2s,
          't2',
          errors
        );
        if (!t1 || !t2) return { errors, result: null };
        return {
          errors,
          result:
            input.mode === 'absolute'
              ? calculateTimeDifference(t1, t2)
              : calculateSignedTimeDifference(t1, t2),
        };
      }
      case 'clock': {
        if (!input.clockStart.trim())
          errors.clockStart = 'Start time required.';
        if (!input.clockEnd.trim()) errors.clockEnd = 'End time required.';
        if (Object.keys(errors).length) return { errors, result: null };
        return {
          errors,
          result: calculateClockTimeDifference(
            input.clockStart,
            input.clockEnd,
            {
              nextDay: input.nextDay,
              format: input.clockFormat,
              startPeriod: input.startPeriod,
              endPeriod: input.endPeriod,
            }
          ),
        };
      }
      case 'date-time': {
        if (!input.startDate.trim())
          errors.startDate = 'Please select a valid start date.';
        if (!input.startTime.trim())
          errors.startTime = 'Start time required.';
        if (!input.endDate.trim())
          errors.endDate = 'Please select a valid end date.';
        if (!input.endTime.trim()) errors.endTime = 'End time required.';
        if (Object.keys(errors).length) return { errors, result: null };
        return {
          errors,
          result: calculateDateTimeDifference({
            startDate: input.startDate,
            startTime: input.startTime,
            endDate: input.endDate,
            endTime: input.endTime,
          }),
        };
      }
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Calculation failed.';
    return { errors: { form: msg }, result: null };
  }
}
