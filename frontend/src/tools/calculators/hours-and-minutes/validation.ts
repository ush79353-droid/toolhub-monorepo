import { buildResult, runConverter } from './calculation';
import type {
  HoursAndMinutesFieldErrors,
  HoursAndMinutesInput,
  HoursAndMinutesResult,
} from './types';

function parseHoursField(
  raw: string,
  key: string
): { value: number; error?: string; field?: string } {
  const t = raw.trim();
  if (t === '') return { value: 0 };
  if (!/^\d+$/.test(t)) {
    return {
      value: 0,
      error: 'Please enter a valid number of hours.',
      field: key,
    };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0) {
    return {
      value: 0,
      error: 'Negative values are not allowed.',
      field: key,
    };
  }
  if (n > 999_999) {
    return {
      value: 0,
      error: 'Please enter hours of 999,999 or less.',
      field: key,
    };
  }
  return { value: n };
}

function parseMinutesField(
  raw: string,
  key: string
): { value: number; error?: string; field?: string } {
  const t = raw.trim();
  if (t === '') return { value: 0 };
  if (!/^\d+$/.test(t)) {
    return {
      value: 0,
      error: 'Please enter a valid number of minutes.',
      field: key,
    };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0) {
    return {
      value: 0,
      error: 'Negative values are not allowed.',
      field: key,
    };
  }
  if (n > 59) {
    return {
      value: 0,
      error: 'Minutes must be between 0 and 59.',
      field: key,
    };
  }
  return { value: n };
}

function parseNonNegDecimal(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { value: null, error: 'Please enter a value.' };
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, error: 'Please enter a valid non-negative number.' };
  }
  return { value: n };
}

export function evaluateHoursAndMinutes(input: HoursAndMinutesInput): {
  errors: HoursAndMinutesFieldErrors;
  result: HoursAndMinutesResult | null;
} {
  const errors: HoursAndMinutesFieldErrors = {};
  const numeric: { hours: number; minutes: number }[] = [];

  for (const entry of input.entries) {
    const h = parseHoursField(entry.hours, `${entry.id}-hours`);
    if (h.error && h.field) errors[h.field] = h.error;
    const m = parseMinutesField(entry.minutes, `${entry.id}-minutes`);
    if (m.error && m.field) errors[m.field] = m.error;
    numeric.push({ hours: h.value, minutes: m.value });
  }

  let converterSummary: string | null = null;
  if (input.converterOpen) {
    try {
      if (
        input.converterMode === 'hm-to-decimal' ||
        input.converterMode === 'decimal-to-hm'
      ) {
        if (input.converterMode === 'hm-to-decimal') {
          const h = parseHoursField(input.converterHours, 'converter-hours');
          if (h.error) errors.converter = h.error;
          const m = parseMinutesField(
            input.converterMinutes,
            'converter-minutes'
          );
          if (m.error) errors.converter = m.error;
          if (!errors.converter) {
            converterSummary = runConverter(
              input.converterMode,
              0,
              h.value,
              m.value
            );
          }
        } else {
          const amt = parseNonNegDecimal(input.converterAmount);
          if (amt.error) errors.converter = amt.error;
          else if (amt.value != null) {
            converterSummary = runConverter(
              input.converterMode,
              amt.value,
              0,
              0
            );
          }
        }
      } else {
        const amt = parseNonNegDecimal(input.converterAmount);
        if (amt.error) errors.converter = amt.error;
        else if (amt.value != null) {
          converterSummary = runConverter(input.converterMode, amt.value, 0, 0);
        }
      }
    } catch {
      errors.converter = 'Unable to convert that value.';
    }
  }

  const hasRowErrors = Object.keys(errors).some(
    (k) => k !== 'converter' && k !== 'form'
  );
  if (hasRowErrors) {
    return { errors, result: null };
  }

  return {
    errors,
    result: buildResult(numeric, input.entries, converterSummary),
  };
}
