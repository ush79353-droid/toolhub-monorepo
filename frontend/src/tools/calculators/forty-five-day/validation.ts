import { calculateFortyFiveDay, parseIsoDate } from './calculation';
import type {
  FortyFiveDayFieldErrors,
  FortyFiveDayInput,
  FortyFiveDayResult,
  TimeUnit,
} from './types';

const MAX_AMOUNT = 100_000;
const UNITS: readonly TimeUnit[] = ['days', 'weeks', 'months', 'years'];

export function resolveMode(
  input: FortyFiveDayInput
): 'forward' | 'reverse' | 'difference' | 'empty' {
  const hasFrom =
    Boolean(input.fromDate.trim()) && !!parseIsoDate(input.fromDate);
  const hasTo = Boolean(input.toDate.trim()) && !!parseIsoDate(input.toDate);
  if (!hasFrom && !hasTo) return 'empty';
  // Both dates present and user edited a date while the other was already set
  if (hasFrom && hasTo && input.lastEdited === 'both') return 'difference';
  if (hasTo && (!hasFrom || input.lastEdited === 'to')) return 'reverse';
  if (hasFrom) return 'forward';
  return 'empty';
}

export function evaluateFortyFiveDay(
  input: FortyFiveDayInput
): { errors: FortyFiveDayFieldErrors; result: FortyFiveDayResult | null } {
  const errors: FortyFiveDayFieldErrors = {};

  const raw = input.amount.trim();
  if (!raw) {
    errors.amount = 'Enter a duration.';
  } else if (!/^\d+(\.\d+)?$/.test(raw)) {
    errors.amount = 'Enter a valid positive number.';
  }
  const amount = Number(raw);
  if (!errors.amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.amount = 'Duration must be greater than zero.';
    } else if (amount > MAX_AMOUNT) {
      errors.amount = `Duration cannot exceed ${MAX_AMOUNT.toLocaleString('en-US')}.`;
    } else if (
      (input.unit === 'days' || input.unit === 'weeks') &&
      !Number.isInteger(amount)
    ) {
      errors.amount = 'Use a whole number for days or weeks.';
    }
  }

  if (!UNITS.includes(input.unit)) {
    errors.form = 'Unsupported time unit.';
  }

  const hasFromRaw = Boolean(input.fromDate.trim());
  const hasToRaw = Boolean(input.toDate.trim());

  if (hasFromRaw && !parseIsoDate(input.fromDate)) {
    errors.fromDate = 'Enter a valid From date.';
  }
  if (hasToRaw && !parseIsoDate(input.toDate)) {
    errors.toDate = 'Enter a valid To date.';
  }

  if (!hasFromRaw && !hasToRaw) {
    errors.form = 'Enter a From date, a To date, or both.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const mode = resolveMode(input);
  if (mode === 'empty') {
    return {
      errors: { form: 'Enter a From date, a To date, or both.' },
      result: null,
    };
  }

  try {
    const result = calculateFortyFiveDay({
      amount,
      unit: input.unit,
      fromDate: input.fromDate,
      toDate: input.toDate,
      includeEndDate: input.includeEndDate,
      mode,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
