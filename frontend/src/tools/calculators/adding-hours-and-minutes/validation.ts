import { calculateAddingHoursMinutes } from './calculation';
import type {
  AddingHoursMinutesFieldErrors,
  AddingHoursMinutesInput,
  AddingHoursMinutesResult,
} from './types';
import { MAX_ENTRIES, MIN_ENTRIES, resizeEntries } from './types';

function parseNonNegInt(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') return { ok: true, value: 0 };
  if (!/^\d+$/.test(t)) {
    return { ok: false, message: `${label} must be a whole number` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { ok: false, message: `${label} must be a whole number` };
  }
  if (n < 0) {
    return { ok: false, message: `${label} cannot be negative` };
  }
  if (n > 1e9) {
    return { ok: false, message: `${label} is too large` };
  }
  return { ok: true, value: n };
}

export function evaluateAddingHoursMinutes(
  input: AddingHoursMinutesInput
): {
  errors: AddingHoursMinutesFieldErrors;
  result: AddingHoursMinutesResult | null;
  normalizedEntries?: AddingHoursMinutesInput['entries'];
} {
  const errors: AddingHoursMinutesFieldErrors = {};

  const countRaw = input.numberOfTimes.trim();
  const countN = Number(countRaw);
  if (
    !countRaw ||
    !Number.isInteger(countN) ||
    countN < MIN_ENTRIES ||
    countN > MAX_ENTRIES
  ) {
    errors.numberOfTimes = `Enter an integer from ${MIN_ENTRIES} to ${MAX_ENTRIES}.`;
  }

  const entries =
    !errors.numberOfTimes && countN !== input.entries.length
      ? resizeEntries(input.entries, countN)
      : input.entries;

  if (entries.length < MIN_ENTRIES || entries.length > MAX_ENTRIES) {
    errors.form = `Use between ${MIN_ENTRIES} and ${MAX_ENTRIES} time entries.`;
  }

  const numeric: { hours: number; minutes: number; sign: 1 | -1 }[] = [];

  entries.forEach((entry, index) => {
    const label = `Time ${index + 1}`;
    const h = parseNonNegInt(entry.hours, `${label} hours`);
    const m = parseNonNegInt(entry.minutes, `${label} minutes`);
    if (!h.ok) {
      errors[`entry-${entry.id}-hours`] = h.message;
    }
    if (!m.ok) {
      errors[`entry-${entry.id}-minutes`] = m.message;
    }
    if (entry.sign !== 1 && entry.sign !== -1) {
      errors[`entry-${entry.id}`] = `${label} has an invalid sign.`;
    } else if (h.ok && m.ok) {
      numeric.push({ hours: h.value, minutes: m.value, sign: entry.sign });
    }
  });

  const hasFieldError = Object.keys(errors).some(
    (k) => k !== 'form' && k !== 'numberOfTimes' && errors[k]
  );

  if (
    errors.form ||
    errors.numberOfTimes ||
    hasFieldError ||
    numeric.length !== entries.length
  ) {
    return {
      errors,
      result: null,
      normalizedEntries: entries !== input.entries ? entries : undefined,
    };
  }

  try {
    const result = calculateAddingHoursMinutes(numeric);
    return {
      errors,
      result,
      normalizedEntries: entries !== input.entries ? entries : undefined,
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
