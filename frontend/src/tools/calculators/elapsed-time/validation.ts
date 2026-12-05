import {
  calculateClockTimeDuration,
  calculateElapsedTime,
} from './calculation';
import type {
  ClockFieldErrors,
  ClockFormInput,
  ClockFormat,
  DurationFieldErrors,
  DurationFormInput,
  ElapsedTimeResult,
} from './types';

function parseIntField(
  raw: string,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; message: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: `Enter ${label}.` };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, message: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value)) {
    return { ok: false, message: `${label} must be a whole number.` };
  }
  if (value < min || value > max) {
    return {
      ok: false,
      message: `${label} must be between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

function hourBounds(format: ClockFormat): { min: number; max: number } {
  return format === '12-hour' ? { min: 1, max: 12 } : { min: 0, max: 23 };
}

export function evaluateDuration(input: DurationFormInput): {
  errors: DurationFieldErrors;
  result: ElapsedTimeResult | null;
} {
  const errors: DurationFieldErrors = {};
  const sh = parseIntField(input.startHours, 'start hours', 0, 1e9);
  const sm = parseIntField(input.startMinutes, 'start minutes', 0, 59);
  const ss = parseIntField(input.startSeconds, 'start seconds', 0, 59);
  const eh = parseIntField(input.endHours, 'end hours', 0, 1e9);
  const em = parseIntField(input.endMinutes, 'end minutes', 0, 59);
  const es = parseIntField(input.endSeconds, 'end seconds', 0, 59);

  if (!sh.ok) errors.startHours = sh.message;
  if (!sm.ok) errors.startMinutes = sm.message;
  if (!ss.ok) errors.startSeconds = ss.message;
  if (!eh.ok) errors.endHours = eh.message;
  if (!em.ok) errors.endMinutes = em.message;
  if (!es.ok) errors.endSeconds = es.message;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateElapsedTime(
        {
          hours: sh.ok ? sh.value : 0,
          minutes: sm.ok ? sm.value : 0,
          seconds: ss.ok ? ss.value : 0,
        },
        {
          hours: eh.ok ? eh.value : 0,
          minutes: em.ok ? em.value : 0,
          seconds: es.ok ? es.value : 0,
        },
        true
      ),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate duration.',
      },
      result: null,
    };
  }
}

export function evaluateClock(input: ClockFormInput): {
  errors: ClockFieldErrors;
  result: ElapsedTimeResult | null;
} {
  const errors: ClockFieldErrors = {};
  const hb = hourBounds(input.format);

  const sh = parseIntField(input.startHour, 'start hour', hb.min, hb.max);
  const sm = parseIntField(input.startMinute, 'start minute', 0, 59);
  const ss = parseIntField(input.startSecond, 'start second', 0, 59);
  const eh = parseIntField(input.endHour, 'end hour', hb.min, hb.max);
  const em = parseIntField(input.endMinute, 'end minute', 0, 59);
  const es = parseIntField(input.endSecond, 'end second', 0, 59);

  if (!sh.ok) errors.startHour = sh.message;
  if (!sm.ok) errors.startMinute = sm.message;
  if (!ss.ok) errors.startSecond = ss.message;
  if (!eh.ok) errors.endHour = eh.message;
  if (!em.ok) errors.endMinute = em.message;
  if (!es.ok) errors.endSecond = es.message;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateClockTimeDuration(
        {
          hours: sh.ok ? sh.value : 0,
          minutes: sm.ok ? sm.value : 0,
          seconds: ss.ok ? ss.value : 0,
          period: input.startPeriod,
        },
        {
          hours: eh.ok ? eh.value : 0,
          minutes: em.ok ? em.value : 0,
          seconds: es.ok ? es.value : 0,
          period: input.endPeriod,
        },
        input.format
      ),
    };
  } catch (e) {
    return {
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate clock duration.',
      },
      result: null,
    };
  }
}
