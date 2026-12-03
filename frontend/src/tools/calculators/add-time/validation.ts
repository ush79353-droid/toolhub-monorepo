import {
  calculateTimeAddition,
  convertBetweenUnits,
  formatConversion,
} from './calculation';
import type {
  AddTimeFieldErrors,
  AddTimeInput,
  AddTimeResult,
  TimeEntryDraft,
} from './types';
import { MAX_TIME_ENTRIES, MIN_TIME_ENTRIES } from './types';

function parseField(
  raw: string,
  label: string,
  allowEmptyAsZero: boolean
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') {
    if (allowEmptyAsZero) return { ok: true, value: 0 };
    return { ok: false, message: `${label} is required` };
  }
  if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\d+\.\d*$/.test(t)) {
    // allow standard number strings
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { ok: false, message: `${label} must be a finite number` };
  }
  if (n < 0) {
    return { ok: false, message: `${label} cannot be negative` };
  }
  if (n > 1e9) {
    return { ok: false, message: `${label} is too large` };
  }
  return { ok: true, value: n };
}

export function validateTimeEntry(
  entry: TimeEntryDraft,
  index: number
): AddTimeFieldErrors {
  const errors: AddTimeFieldErrors = {};
  const prefix = `entry-${entry.id}`;
  const h = parseField(entry.hours, `Time ${index + 1} hours`, true);
  const m = parseField(entry.minutes, `Time ${index + 1} minutes`, true);
  const s = parseField(entry.seconds, `Time ${index + 1} seconds`, true);
  if (!h.ok) errors[`${prefix}-hours`] = h.message;
  if (!m.ok) errors[`${prefix}-minutes`] = m.message;
  if (!s.ok) errors[`${prefix}-seconds`] = s.message;
  return errors;
}

export function evaluateAddTime(input: AddTimeInput): {
  errors: AddTimeFieldErrors;
  result: AddTimeResult | null;
} {
  const errors: AddTimeFieldErrors = {};

  if (
    input.entries.length < MIN_TIME_ENTRIES ||
    input.entries.length > MAX_TIME_ENTRIES
  ) {
    errors.form = `Use between ${MIN_TIME_ENTRIES} and ${MAX_TIME_ENTRIES} time rows`;
  }

  const numeric: { hours: number; minutes: number; seconds: number }[] = [];

  input.entries.forEach((entry, index) => {
    const rowErrors = validateTimeEntry(entry, index);
    Object.assign(errors, rowErrors);
    const prefix = `entry-${entry.id}`;
    if (
      !rowErrors[`${prefix}-hours`] &&
      !rowErrors[`${prefix}-minutes`] &&
      !rowErrors[`${prefix}-seconds`]
    ) {
      const h = parseField(entry.hours, 'hours', true);
      const m = parseField(entry.minutes, 'minutes', true);
      const s = parseField(entry.seconds, 'seconds', true);
      if (h.ok && m.ok && s.ok) {
        numeric.push({ hours: h.value, minutes: m.value, seconds: s.value });
      }
    }
  });

  let convertSummary: string | null = null;
  if (input.advancedOpen && input.convertAmount.trim() !== '') {
    const amt = parseField(input.convertAmount, 'Convert amount', false);
    if (!amt.ok) {
      errors.convertAmount = amt.message;
    } else {
      try {
        convertSummary = formatConversion(
          amt.value,
          input.convertFrom,
          input.convertTo
        );
        // touch convertBetweenUnits so invalid pairs never slip
        convertBetweenUnits(amt.value, input.convertFrom, input.convertTo);
      } catch {
        errors.convertAmount = 'Conversion failed';
      }
    }
  }

  const hasFieldError = Object.keys(errors).some(
    (k) => k !== 'form' && errors[k]
  );
  if (errors.form || hasFieldError || numeric.length !== input.entries.length) {
    return { errors, result: null };
  }

  const result = calculateTimeAddition(
    numeric,
    input.resultFormat,
    convertSummary
  );
  return { errors, result };
}
