import { parseClockToMinutes } from '../time-card/calculation';
import {
  buildAddResult,
  buildBetweenResult,
  buildConvertResult,
  buildWeeklyResult,
} from './calculation';
import type {
  HoursFieldErrors,
  HoursInput,
  HoursResult,
} from './types';
import { WEEKDAY_KEYS } from './types';

function parseNonNegNumber(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { value: null, error: `Please enter ${label}.` };
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  return { value: n };
}

function requireTime(
  raw: string,
  label: string
): { value: string | null; error?: string } {
  const t = raw.trim();
  if (!t) return { value: null, error: `Please enter ${label}.` };
  if (parseClockToMinutes(t) == null) {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  return { value: t };
}

export function evaluateHours(input: HoursInput): {
  errors: HoursFieldErrors;
  result: HoursResult | null;
} {
  const errors: HoursFieldErrors = {};

  if (input.mode === 'add') {
    const start = requireTime(input.addStart, 'a start time');
    if (start.error) errors.addStart = start.error;
    const hours = parseNonNegNumber(input.addHours, 'hours');
    if (hours.error) errors.addHours = hours.error;
    const minutes = parseNonNegNumber(input.addMinutes, 'minutes');
    if (minutes.error) errors.addMinutes = minutes.error;
    else if (minutes.value != null && minutes.value >= 60 && !/\./.test(input.addHours)) {
      // allow minutes >= 60; they'll normalize via timeToMinutes
    }
    if (
      Object.keys(errors).length > 0 ||
      start.value == null ||
      hours.value == null ||
      minutes.value == null
    ) {
      return { errors, result: null };
    }
    try {
      return {
        errors,
        result: buildAddResult(start.value, hours.value, minutes.value),
      };
    } catch {
      errors.form = 'Unable to add that duration.';
      return { errors, result: null };
    }
  }

  if (input.mode === 'convert') {
    if (input.convertFrom === 'hours-minutes' || input.convertTo === 'hours-minutes') {
      // amount used when from is not hours-minutes
    }
    if (input.convertFrom === 'hours-minutes') {
      const h = parseNonNegNumber(input.convertHoursPart, 'hours');
      if (h.error) errors.convertHoursPart = h.error;
      const m = parseNonNegNumber(input.convertMinutesPart, 'minutes');
      if (m.error) errors.convertMinutesPart = m.error;
      if (Object.keys(errors).length > 0 || h.value == null || m.value == null) {
        return { errors, result: null };
      }
      try {
        return {
          errors,
          result: buildConvertResult(
            input.convertFrom,
            input.convertTo,
            0,
            h.value,
            m.value
          ),
        };
      } catch {
        errors.form = 'Unable to convert.';
        return { errors, result: null };
      }
    }
    const amount = parseNonNegNumber(input.convertAmount, 'an amount');
    if (amount.error) errors.convertAmount = amount.error;
    if (amount.value == null) return { errors, result: null };
    try {
      return {
        errors,
        result: buildConvertResult(
          input.convertFrom,
          input.convertTo,
          amount.value,
          0,
          0
        ),
      };
    } catch {
      errors.form = 'Unable to convert.';
      return { errors, result: null };
    }
  }

  if (input.mode === 'between') {
    const start = requireTime(input.betweenStart, 'a start time');
    if (start.error) errors.betweenStart = start.error;
    const end = requireTime(input.betweenEnd, 'an end time');
    if (end.error) errors.betweenEnd = end.error;
    if (Object.keys(errors).length > 0 || start.value == null || end.value == null) {
      return { errors, result: null };
    }
    try {
      return {
        errors,
        result: buildBetweenResult(
          start.value,
          end.value,
          input.betweenOvernight
        ),
      };
    } catch {
      errors.form =
        'End time is before start time. Enable overnight, or fix the times.';
      return { errors, result: null };
    }
  }

  if (input.mode === 'weekly') {
    let any = false;
    for (const day of WEEKDAY_KEYS) {
      const sch = input.week[day];
      if (!sch.enabled) continue;
      any = true;
      if (parseClockToMinutes(sch.startTime) == null) {
        errors.week = `Please enter a valid start time for ${day}.`;
        break;
      }
      if (parseClockToMinutes(sch.endTime) == null) {
        errors.week = `Please enter a valid end time for ${day}.`;
        break;
      }
      const br = Number(sch.breakMinutes);
      if (!Number.isFinite(br) || br < 0) {
        errors.week = `Please enter a valid break for ${day}.`;
        break;
      }
    }
    if (!any) {
      errors.week = 'Enable at least one working day.';
    }
    if (errors.week) return { errors, result: null };
    try {
      return { errors, result: buildWeeklyResult(input.week) };
    } catch {
      errors.week =
        'A day’s break exceeds worked time, or times are invalid.';
      return { errors, result: null };
    }
  }

  // timer — result comes from live elapsed in the UI
  return { errors, result: null };
}
