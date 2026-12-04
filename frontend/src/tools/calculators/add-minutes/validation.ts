import { calculateTimeTotal } from './calculation';
import type {
  AddMinutesFieldErrors,
  AddMinutesInput,
  AddMinutesResult,
  TimeUnit,
} from './types';
import { MAX_ENTRIES, MIN_ENTRIES, maybeGrowEntries } from './types';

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
    return {
      ok: false,
      message: `${label}: use the row sign for negative durations`,
    };
  }
  if (n > 1e9) {
    return { ok: false, message: `${label} is too large` };
  }
  return { ok: true, value: n };
}

export function evaluateAddMinutes(input: AddMinutesInput): {
  errors: AddMinutesFieldErrors;
  result: AddMinutesResult | null;
  normalizedEntries?: AddMinutesInput['entries'];
} {
  const errors: AddMinutesFieldErrors = {};

  let entries = input.entries;
  if (entries.length < MIN_ENTRIES) {
    errors.form = `Use at least ${MIN_ENTRIES} time entries.`;
  }
  if (entries.length > MAX_ENTRIES) {
    errors.form = `At most ${MAX_ENTRIES} time entries.`;
    entries = entries.slice(0, MAX_ENTRIES);
  }

  if (!UNITS.includes(input.resultUnit)) {
    errors.form = 'Unsupported result unit.';
  }

  const numeric: { value: number; unit: TimeUnit; sign: 1 | -1 }[] = [];

  entries.forEach((entry, index) => {
    const label = `Time ${index + 1}`;
    const parsed = parseNonNeg(entry.value, label);
    if (!parsed.ok) {
      errors[`entry-${entry.id}`] = parsed.message;
    } else if (!UNITS.includes(entry.unit)) {
      errors[`entry-${entry.id}`] = `${label} has an unsupported unit.`;
    } else if (entry.sign !== 1 && entry.sign !== -1) {
      errors[`entry-${entry.id}`] = `${label} has an invalid sign.`;
    } else {
      numeric.push({
        value: parsed.value,
        unit: entry.unit,
        sign: entry.sign,
      });
    }
  });

  const grown = maybeGrowEntries(entries);
  const normalizedEntries =
    grown.length !== input.entries.length ||
    grown.some((e, i) => e.id !== input.entries[i]?.id)
      ? grown
      : entries !== input.entries
        ? entries
        : undefined;

  const hasFieldError = Object.keys(errors).some(
    (k) => k !== 'form' && errors[k]
  );

  if (errors.form || hasFieldError || numeric.length !== entries.length) {
    return { errors, result: null, normalizedEntries };
  }

  try {
    const result = calculateTimeTotal(numeric, input.resultUnit);
    return { errors, result, normalizedEntries };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
      normalizedEntries,
    };
  }
}
