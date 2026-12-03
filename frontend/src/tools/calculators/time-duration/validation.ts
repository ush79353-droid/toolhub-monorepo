import {
  calculateClockDuration,
  calculateElapsedDuration,
} from './calculation';
import type {
  AmPm,
  ClockInput,
  DurationResult,
  TimeDurationFieldErrors,
  TimeDurationInput,
  TimeInput,
} from './types';

function parseNonNegInt(
  raw: string,
  key: string,
  errors: TimeDurationFieldErrors,
  emptyMsg: string
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = emptyMsg;
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = emptyMsg;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n > 1e9) {
    errors[key] = emptyMsg;
    return null;
  }
  return n;
}

function parseMinSec(
  raw: string,
  key: string,
  label: 'Minutes' | 'Seconds',
  errors: TimeDurationFieldErrors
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

function parseElapsedHms(
  h: string,
  m: string,
  s: string,
  prefix: string,
  errors: TimeDurationFieldErrors
): TimeInput | null {
  const hours = parseNonNegInt(
    h,
    `${prefix}H`,
    errors,
    'Please enter a valid hour.'
  );
  const minutes = parseMinSec(m, `${prefix}M`, 'Minutes', errors);
  const seconds = parseMinSec(s, `${prefix}S`, 'Seconds', errors);
  if (hours == null || minutes == null || seconds == null) return null;
  return { hours, minutes, seconds };
}

function parseClockHour(
  raw: string,
  key: string,
  format: TimeDurationInput['clockFormat'],
  errors: TimeDurationFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '' || !/^\d+$/.test(t)) {
    errors[key] = 'Please enter a valid hour.';
    return null;
  }
  const n = Number(t);
  if (format === '12-hour') {
    if (n < 1 || n > 12) {
      errors[key] = 'Hour must be between 1 and 12.';
      return null;
    }
  } else if (n < 0 || n > 23) {
    errors[key] = 'Hour must be between 0 and 23.';
    return null;
  }
  return n;
}

function parseClock(
  h: string,
  m: string,
  s: string,
  period: AmPm,
  prefix: string,
  format: TimeDurationInput['clockFormat'],
  errors: TimeDurationFieldErrors
): ClockInput | null {
  const hours = parseClockHour(h, `${prefix}H`, format, errors);
  const minutes = parseMinSec(m, `${prefix}M`, 'Minutes', errors);
  const seconds = parseMinSec(s, `${prefix}S`, 'Seconds', errors);
  if (hours == null || minutes == null || seconds == null) return null;
  return {
    hours,
    minutes,
    seconds,
    period: format === '12-hour' ? period : undefined,
  };
}

export function evaluateTimeDuration(input: TimeDurationInput): {
  errors: TimeDurationFieldErrors;
  elapsed: DurationResult | null;
  clock: DurationResult | null;
} {
  const errors: TimeDurationFieldErrors = {};
  let elapsed: DurationResult | null = null;
  let clock: DurationResult | null = null;

  const start = parseElapsedHms(
    input.eStartH,
    input.eStartM,
    input.eStartS,
    'eStart',
    errors
  );
  const end = parseElapsedHms(
    input.eEndH,
    input.eEndM,
    input.eEndS,
    'eEnd',
    errors
  );

  const elapsedKeys = [
    'eStartH',
    'eStartM',
    'eStartS',
    'eEndH',
    'eEndM',
    'eEndS',
  ];
  const elapsedOk = elapsedKeys.every((k) => !errors[k]);

  if (elapsedOk && start && end) {
    try {
      elapsed = calculateElapsedDuration(start, end, {
        nextDay: input.elapsedNextDay,
        allowNegative: input.elapsedAllowNegative,
      });
    } catch (e) {
      errors.elapsedForm =
        e instanceof Error ? e.message : 'Elapsed calculation failed.';
    }
  }

  const cStart = parseClock(
    input.cStartH,
    input.cStartM,
    input.cStartS,
    input.cStartPeriod,
    'cStart',
    input.clockFormat,
    errors
  );
  const cEnd = parseClock(
    input.cEndH,
    input.cEndM,
    input.cEndS,
    input.cEndPeriod,
    'cEnd',
    input.clockFormat,
    errors
  );

  const clockKeys = [
    'cStartH',
    'cStartM',
    'cStartS',
    'cEndH',
    'cEndM',
    'cEndS',
  ];
  const clockOk = clockKeys.every((k) => !errors[k]);

  if (clockOk && cStart && cEnd) {
    try {
      clock = calculateClockDuration(
        cStart,
        cEnd,
        input.clockFormat,
        { nextDay: input.clockNextDay }
      );
    } catch (e) {
      errors.clockForm =
        e instanceof Error ? e.message : 'Clock calculation failed.';
    }
  }

  return { errors, elapsed, clock };
}
