import {
  computeDateSlack,
  computeDurationSlack,
  isValidIsoDate,
  parseHolidaysCsv,
} from './calculation';
import type {
  SlackTimeFieldErrors,
  SlackTimeInput,
  SlackTimeResult,
} from './types';

function parseDuration(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  return { ok: true, value };
}

export function validateSlackTimeInputs(input: SlackTimeInput): {
  ok: boolean;
  errors: SlackTimeFieldErrors;
} {
  const errors: SlackTimeFieldErrors = {};

  if (input.mode === 'dates') {
    if (!input.earliestStartDate.trim()) {
      errors.earliestStartDate = 'Earliest Start Time is required.';
    } else if (!isValidIsoDate(input.earliestStartDate)) {
      errors.earliestStartDate = 'Enter a valid calendar date.';
    }

    if (!input.latestStartDate.trim()) {
      errors.latestStartDate = 'Latest Start Time is required.';
    } else if (!isValidIsoDate(input.latestStartDate)) {
      errors.latestStartDate = 'Enter a valid calendar date.';
    }

    if (input.calendarMode === 'working' && input.holidaysCsv.trim()) {
      const { invalid } = parseHolidaysCsv(input.holidaysCsv);
      if (invalid.length > 0) {
        errors.holidaysCsv = `Invalid holiday date(s): ${invalid.slice(0, 3).join(', ')}`;
      }
    }
  } else {
    const es = parseDuration(input.earliestDuration, 'Earliest Start');
    if (!es.ok) errors.earliestDuration = es.error;
    const ls = parseDuration(input.latestDuration, 'Latest Start');
    if (!ls.ok) errors.latestDuration = ls.error;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateSlackTime(input: SlackTimeInput): {
  errors: SlackTimeFieldErrors;
  result: SlackTimeResult | null;
} {
  const { ok, errors } = validateSlackTimeInputs(input);
  if (!ok) return { errors, result: null };

  try {
    if (input.mode === 'dates') {
      const { holidays } = parseHolidaysCsv(input.holidaysCsv);
      const result = computeDateSlack({
        earliestStart: input.earliestStartDate,
        latestStart: input.latestStartDate,
        calendarMode: input.calendarMode,
        holidays,
      });
      return { errors: {}, result };
    }

    const result = computeDurationSlack({
      earliest: Number(input.earliestDuration),
      latest: Number(input.latestDuration),
      unit: input.durationUnit,
    });
    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
