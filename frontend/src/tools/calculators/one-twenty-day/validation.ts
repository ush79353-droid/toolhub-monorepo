import { calculateOneTwentyDay, parseIsoDate } from './calculation';
import type {
  OneTwentyDayFieldErrors,
  OneTwentyDayInput,
  OneTwentyDayResult,
  TimeUnit,
} from './types';

const MAX_AMOUNT = 100_000;
const UNITS: readonly TimeUnit[] = ['days', 'weeks', 'months', 'years'];

export function evaluateOneTwentyDay(
  input: OneTwentyDayInput
): { errors: OneTwentyDayFieldErrors; result: OneTwentyDayResult | null } {
  const errors: OneTwentyDayFieldErrors = {};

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

  const hasFrom = Boolean(input.fromDate.trim());
  const hasTo = Boolean(input.toDate.trim());

  if (input.lastEdited === 'from' || !hasTo) {
    if (!hasFrom) errors.fromDate = 'Select a From date.';
    else if (!parseIsoDate(input.fromDate)) {
      errors.fromDate = 'Enter a valid From date.';
    }
  } else {
    if (!hasTo) errors.toDate = 'Select a To date.';
    else if (!parseIsoDate(input.toDate)) {
      errors.toDate = 'Enter a valid To date.';
    }
  }

  // If reverse but to invalid, already set; if forward from invalid, set.
  if (input.lastEdited === 'to' && hasTo && !parseIsoDate(input.toDate)) {
    errors.toDate = 'Enter a valid To date.';
  }
  if (input.lastEdited === 'from' && hasFrom && !parseIsoDate(input.fromDate)) {
    errors.fromDate = 'Enter a valid From date.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = calculateOneTwentyDay({
      amount,
      unit: input.unit,
      fromDate: input.fromDate,
      toDate: input.toDate,
      includeStartDate: input.includeStartDate,
      lastEdited: input.lastEdited,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
