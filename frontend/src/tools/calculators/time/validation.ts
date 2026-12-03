import {
  addTime,
  dateTimeDifference,
  divideTime,
  multiplyTime,
  subtractTime,
  timeToTimeDifference,
} from './calculation';
import type {
  TimeCalculationResult,
  TimeCalculatorFieldErrors,
  TimeCalculatorInput,
  TimeDuration,
} from './types';

function parseHours(
  raw: string,
  key: string,
  errors: TimeCalculatorFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = 'Hours required.';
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
  errors: TimeCalculatorFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = `${label} required.`;
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = `${label} must be 0–59.`;
    return null;
  }
  const n = Number(t);
  if (n < 0 || n > 59) {
    errors[key] = `${label} must be 0–59.`;
    return null;
  }
  return n;
}

function parseDuration(
  h: string,
  m: string,
  s: string,
  prefix: string,
  errors: TimeCalculatorFieldErrors
): TimeDuration | null {
  const hours = parseHours(h, `${prefix}h`, errors);
  const minutes = parseMinSec(m, `${prefix}m`, 'Minutes', errors);
  const seconds = parseMinSec(s, `${prefix}s`, 'Seconds', errors);
  if (hours == null || minutes == null || seconds == null) return null;
  return { hours, minutes, seconds };
}

function parseFactor(
  raw: string,
  key: string,
  errors: TimeCalculatorFieldErrors,
  allowZero: boolean
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = 'Value required.';
    return null;
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(t)) {
    errors[key] = 'Enter a valid number.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = 'Enter a finite number.';
    return null;
  }
  if (!allowZero && n === 0) {
    errors[key] = 'Cannot divide by zero.';
    return null;
  }
  return n;
}

export function evaluateTimeCalculator(input: TimeCalculatorInput): {
  errors: TimeCalculatorFieldErrors;
  result: TimeCalculationResult | null;
} {
  const errors: TimeCalculatorFieldErrors = {};

  try {
    switch (input.mode) {
      case 'add': {
        const t1 = parseDuration(
          input.a1h,
          input.a1m,
          input.a1s,
          'a1',
          errors
        );
        const t2 = parseDuration(
          input.a2h,
          input.a2m,
          input.a2s,
          'a2',
          errors
        );
        if (!t1 || !t2) return { errors, result: null };
        return { errors, result: addTime([t1, t2]) };
      }
      case 'subtract': {
        const t1 = parseDuration(
          input.s1h,
          input.s1m,
          input.s1s,
          's1',
          errors
        );
        const t2 = parseDuration(
          input.s2h,
          input.s2m,
          input.s2s,
          's2',
          errors
        );
        if (!t1 || !t2) return { errors, result: null };
        return { errors, result: subtractTime(t1, t2) };
      }
      case 'multiply': {
        const t = parseDuration(input.mh, input.mm, input.ms, 'm', errors);
        const n = parseFactor(input.factor, 'factor', errors, true);
        if (!t || n == null) return { errors, result: null };
        return { errors, result: multiplyTime(t, n) };
      }
      case 'divide': {
        const t = parseDuration(input.mh, input.mm, input.ms, 'm', errors);
        const n = parseFactor(input.factor, 'factor', errors, false);
        if (!t || n == null) return { errors, result: null };
        return { errors, result: divideTime(t, n) };
      }
      case 'date-diff': {
        if (!input.startDate.trim()) errors.startDate = 'Start date required.';
        if (!input.startTime.trim()) errors.startTime = 'Start time required.';
        if (!input.endDate.trim()) errors.endDate = 'End date required.';
        if (!input.endTime.trim()) errors.endTime = 'End time required.';
        if (Object.keys(errors).length) return { errors, result: null };
        return {
          errors,
          result: dateTimeDifference(
            input.startDate,
            input.startTime,
            input.endDate,
            input.endTime
          ),
        };
      }
      case 'time-to-time': {
        if (!input.clockStart.trim())
          errors.clockStart = 'Start time required.';
        if (!input.clockEnd.trim()) errors.clockEnd = 'End time required.';
        if (Object.keys(errors).length) return { errors, result: null };
        return {
          errors,
          result: timeToTimeDifference(
            input.clockStart,
            input.clockEnd,
            input.nextDay
          ),
        };
      }
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Calculation failed.';
    return { errors: { form: msg }, result: null };
  }
}
