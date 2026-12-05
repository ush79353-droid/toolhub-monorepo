import {
  buildAddResult,
  buildConvertResult,
  totalSecondsFromLastEdited,
} from './calculation';
import type {
  MinuteFieldErrors,
  MinuteInput,
  MinuteResult,
  TimeEntry,
} from './types';

const ABS_MAX = 1e15;

function parseOptionalNumber(
  raw: string,
  key: string,
  errors: MinuteFieldErrors,
  allowEmpty: boolean
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (!allowEmpty) errors[key] = 'Please enter a valid number.';
    return null;
  }
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    errors[key] = 'Please enter a valid number.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = 'Please enter a valid number.';
    return null;
  }
  if (Math.abs(n) > ABS_MAX) {
    errors[key] = 'Time value exceeds the supported limit.';
    return null;
  }
  return n;
}

function validateEntry(
  entry: TimeEntry,
  errors: MinuteFieldErrors
): boolean {
  let ok = true;
  for (const [field, key] of [
    [entry.hours, `${entry.id}-hours`],
    [entry.minutes, `${entry.id}-minutes`],
    [entry.seconds, `${entry.id}-seconds`],
  ] as const) {
    if (field.trim() === '') continue;
    if (!/^-?\d+(\.\d+)?$/.test(field.trim())) {
      errors[key] = 'Please enter a valid time value.';
      ok = false;
      continue;
    }
    const n = Number(field);
    if (!Number.isFinite(n) || Math.abs(n) > ABS_MAX) {
      errors[key] = 'Please enter a valid time value.';
      ok = false;
    }
  }
  return ok;
}

export function evaluateMinute(input: MinuteInput): {
  errors: MinuteFieldErrors;
  result: MinuteResult | null;
} {
  const errors: MinuteFieldErrors = {};

  if (input.mode === 'convert') {
    // Validate the active field(s)
    if (input.lastEdited === 'hms') {
      parseOptionalNumber(input.hours || '0', 'hours', errors, true);
      parseOptionalNumber(input.minutesPart || '0', 'minutesPart', errors, true);
      parseOptionalNumber(input.secondsPart || '0', 'secondsPart', errors, true);
      if (
        input.hours.trim() === '' &&
        input.minutesPart.trim() === '' &&
        input.secondsPart.trim() === ''
      ) {
        return { errors, result: null };
      }
      for (const k of ['hours', 'minutesPart', 'secondsPart'] as const) {
        if (errors[k]) return { errors, result: null };
      }
    } else {
      const map: Record<string, string> = {
        minutes: input.minutes,
        seconds: input.seconds,
        hours: input.hoursScalar,
        days: input.days,
        weeks: input.weeks,
        months: input.months,
        years: input.years,
      };
      const raw = map[input.lastEdited] ?? '';
      const v = parseOptionalNumber(raw, input.lastEdited, errors, false);
      if (v == null || errors[input.lastEdited]) {
        return { errors, result: null };
      }
    }

    const total = totalSecondsFromLastEdited(input);
    if (total == null || !Number.isFinite(total)) {
      return { errors, result: null };
    }
    if (Math.abs(total) > ABS_MAX) {
      errors.form = 'Time value exceeds the supported limit.';
      return { errors, result: null };
    }
    return { errors, result: buildConvertResult(total) };
  }

  // Add mode
  let anyValue = false;
  let rowsOk = true;
  for (const entry of input.entries) {
    if (
      entry.hours.trim() !== '' ||
      entry.minutes.trim() !== '' ||
      entry.seconds.trim() !== ''
    ) {
      anyValue = true;
    }
    if (!validateEntry(entry, errors)) rowsOk = false;
  }
  if (!anyValue) {
    errors.form = 'Please enter at least one time entry.';
    return { errors, result: null };
  }
  if (!rowsOk) return { errors, result: null };
  return { errors, result: buildAddResult(input.entries) };
}
