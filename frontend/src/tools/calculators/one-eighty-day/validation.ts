import { calculateOneEightyDay, parseIsoDate } from './calculation';
import { normalizeDate } from '@/tools/calculators/day-counter/calculation';
import type {
  OneEightyDayFieldErrors,
  OneEightyDayInput,
  OneEightyDayResult,
  TimeUnit,
} from './types';
import { MAX_EXCLUSIONS } from './types';

const MAX_AMOUNT = 100_000;
const UNITS: readonly TimeUnit[] = ['days', 'weeks', 'months', 'years'];

function validateExclusionList(
  list: readonly string[],
  label: string
): string | undefined {
  const filled = list.map((s) => s.trim()).filter(Boolean);
  if (filled.length > MAX_EXCLUSIONS) {
    return `At most ${MAX_EXCLUSIONS} ${label}.`;
  }
  for (const raw of filled) {
    if (!normalizeDate(raw)) {
      return `Each ${label.slice(0, -1)} must be a valid date.`;
    }
  }
  return undefined;
}

export function evaluateOneEightyDay(
  input: OneEightyDayInput
): { errors: OneEightyDayFieldErrors; result: OneEightyDayResult | null } {
  const errors: OneEightyDayFieldErrors = {};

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

  if (input.workingDays.length === 0 && !input.excludeWeekends) {
    errors.form = 'Select at least one working day.';
  }

  const holidayErr = validateExclusionList(input.holidays, 'holidays');
  if (holidayErr) errors.holidays = holidayErr;
  const customErr = validateExclusionList(
    input.customExcludedDates,
    'excluded dates'
  );
  if (customErr) errors.customExcludedDates = customErr;

  const hasFrom = Boolean(input.fromDate.trim());
  const hasTo = Boolean(input.toDate.trim());

  if (input.lastEdited === 'to' || (!hasFrom && hasTo)) {
    if (!hasTo) errors.toDate = 'Select a To date.';
    else if (!parseIsoDate(input.toDate)) {
      errors.toDate = 'Enter a valid To date.';
    }
  } else {
    if (!hasFrom) errors.fromDate = 'Select a From date.';
    else if (!parseIsoDate(input.fromDate)) {
      errors.fromDate = 'Enter a valid From date.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const focus =
      input.lastEdited === 'to'
        ? 'to'
        : ('from' as const);
    const result = calculateOneEightyDay({
      amount,
      unit: input.unit,
      fromDate: input.fromDate,
      toDate: input.toDate,
      includeEndDate: input.includeEndDate,
      lastEdited: focus,
      workingDays: input.workingDays,
      excludeWeekends: input.excludeWeekends,
      excludeHolidays: input.excludeHolidays,
      holidays: input.holidays,
      customExcludedDates: input.customExcludedDates,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
