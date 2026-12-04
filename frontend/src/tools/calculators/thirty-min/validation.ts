import { calculateThirtyMinResult } from './calculation';
import type {
  ThirtyMinFieldErrors,
  ThirtyMinInput,
  ThirtyMinResult,
  TimeUnit,
} from './types';
import { MAX_ENTRIES, MIN_ENTRIES, resizeEntries } from './types';

const UNITS: readonly TimeUnit[] = ['seconds', 'minutes', 'hours', 'days'];

function parseNonNeg(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === '') return { ok: true, value: 0 };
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

export function evaluateThirtyMin(input: ThirtyMinInput): {
  errors: ThirtyMinFieldErrors;
  result: ThirtyMinResult | null;
  normalizedEntries?: ThirtyMinInput['entries'];
} {
  const errors: ThirtyMinFieldErrors = {};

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

  const numeric: { value: number; unit: TimeUnit }[] = [];

  entries.forEach((entry, index) => {
    const label = `Time ${index + 1}`;
    const parsed = parseNonNeg(entry.value, label);
    if (!parsed.ok) {
      errors[`entry-${entry.id}`] = parsed.message;
    } else if (!UNITS.includes(entry.unit)) {
      errors[`entry-${entry.id}`] = `${label} has an unsupported unit.`;
    } else {
      numeric.push({ value: parsed.value, unit: entry.unit });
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
    const result = calculateThirtyMinResult(numeric);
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
