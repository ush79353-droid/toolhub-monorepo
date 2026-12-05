import { calculateTotalTime, isTimeUnit } from './calculation';
import type {
  CountHoursFieldErrors,
  CountHoursInput,
  CountHoursResult,
  TimeValueDraft,
} from './types';
import { MAX_ENTRIES, MIN_ENTRIES, resizeTimeValues } from './types';

const MAX_VALUE = 1e12;

function parseNonNeg(
  raw: string,
  label: string,
  emptyAsZero: boolean
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (emptyAsZero) return { ok: true, value: 0 };
    return { ok: false, message: `Enter ${label}.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { ok: false, message: `${label} must be a number.` };
  }
  if (n < 0) {
    return { ok: false, message: `${label} cannot be negative.` };
  }
  if (n > MAX_VALUE) {
    return { ok: false, message: `${label} is unrealistically large.` };
  }
  return { ok: true, value: n };
}

function parseDraft(
  draft: TimeValueDraft,
  label: string,
  emptyAsZero: boolean,
  errors: CountHoursFieldErrors,
  errorKey: string
): { value: number; unit: TimeValueDraft['unit'] } | null {
  if (!isTimeUnit(draft.unit)) {
    errors[errorKey] = `${label} has an invalid unit.`;
    return null;
  }
  const parsed = parseNonNeg(draft.value, label, emptyAsZero);
  if (!parsed.ok) {
    errors[errorKey] = parsed.message;
    return null;
  }
  return { value: parsed.value, unit: draft.unit };
}

export function evaluateCountHours(input: CountHoursInput): {
  errors: CountHoursFieldErrors;
  result: CountHoursResult | null;
  normalizedTimeValues?: CountHoursInput['timeValues'];
} {
  const errors: CountHoursFieldErrors = {};

  const countRaw = input.numberOfEntries.trim();
  const countN = Number(countRaw);
  if (
    !countRaw ||
    !Number.isInteger(countN) ||
    countN < MIN_ENTRIES ||
    countN > MAX_ENTRIES
  ) {
    errors.numberOfEntries = `Select an integer from ${MIN_ENTRIES} to ${MAX_ENTRIES}.`;
  }

  const timeValues =
    !errors.numberOfEntries && countN !== input.timeValues.length
      ? resizeTimeValues(input.timeValues, countN)
      : input.timeValues;

  if (timeValues.length < MIN_ENTRIES || timeValues.length > MAX_ENTRIES) {
    errors.form = `Use between ${MIN_ENTRIES} and ${MAX_ENTRIES} time entries.`;
  }

  const numeric: { value: number; unit: TimeValueDraft['unit'] }[] = [];
  timeValues.forEach((entry, index) => {
    const parsed = parseDraft(
      entry,
      `Time ${index + 1}`,
      true,
      errors,
      `entry-${entry.id}`
    );
    if (parsed) numeric.push(parsed);
  });

  const additional = parseDraft(
    input.additionalTime,
    'Total Time',
    true,
    errors,
    'additionalTime'
  );

  const hasFieldError = Object.keys(errors).some(
    (k) => k !== 'form' && k !== 'numberOfEntries' && errors[k]
  );

  if (
    errors.form ||
    errors.numberOfEntries ||
    hasFieldError ||
    !additional ||
    numeric.length !== timeValues.length
  ) {
    return {
      errors,
      result: null,
      normalizedTimeValues:
        timeValues !== input.timeValues ? timeValues : undefined,
    };
  }

  try {
    const result = calculateTotalTime(numeric, additional);
    return {
      errors,
      result,
      normalizedTimeValues:
        timeValues !== input.timeValues ? timeValues : undefined,
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
