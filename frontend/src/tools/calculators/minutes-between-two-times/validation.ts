import { calculateMinutesBetweenTwoTimes } from './calculation';
import type {
  ClockFormat,
  MinutesBetweenTwoTimesFieldErrors,
  MinutesBetweenTwoTimesInput,
  MinutesBetweenTwoTimesResult,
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

export function evaluateMinutesBetweenTwoTimes(
  input: MinutesBetweenTwoTimesInput
): {
  errors: MinutesBetweenTwoTimesFieldErrors;
  result: MinutesBetweenTwoTimesResult | null;
} {
  const errors: MinutesBetweenTwoTimesFieldErrors = {};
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
    const result = calculateMinutesBetweenTwoTimes(
      input.format,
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
      input.durationUnit
    );
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate minutes between these times.' },
      result: null,
    };
  }
}
