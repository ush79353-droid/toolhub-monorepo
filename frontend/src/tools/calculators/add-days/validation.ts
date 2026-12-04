import { calculateAddDays, parseIsoDate } from './calculation';
import { normalizeDate } from '@/tools/calculators/day-counter/calculation';
import type {
  AddDaysFieldErrors,
  AddDaysInput,
  AddDaysResult,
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

export function resolveMode(
  input: AddDaysInput
): 'forward' | 'reverse' | 'difference' | 'empty' {
  const hasFrom =
    Boolean(input.fromDate.trim()) && !!parseIsoDate(input.fromDate);
  const hasTo = Boolean(input.toDate.trim()) && !!parseIsoDate(input.toDate);
  if (!hasFrom && !hasTo) return 'empty';
  if (
    hasFrom &&
    hasTo &&
    (input.lastEdited === 'both' || input.lastEdited === 'amount')
  ) {
    return 'difference';
  }
  if (hasTo && (!hasFrom || input.lastEdited === 'to')) return 'reverse';
  if (hasFrom) return 'forward';
  return 'empty';
}

export function evaluateAddDays(
  input: AddDaysInput
): { errors: AddDaysFieldErrors; result: AddDaysResult | null } {
  const errors: AddDaysFieldErrors = {};

  const raw = input.amount.trim();
  if (!raw) {
    errors.amount = 'Enter a duration (0 and negatives allowed).';
  } else if (!/^-?\d+(\.\d+)?$/.test(raw)) {
    errors.amount = 'Enter a valid number (optionally negative).';
  }
  const amount = Number(raw);
  if (!errors.amount) {
    if (!Number.isFinite(amount)) {
      errors.amount = 'Enter a valid number.';
    } else if (Math.abs(amount) > MAX_AMOUNT) {
      errors.amount = `Duration magnitude cannot exceed ${MAX_AMOUNT.toLocaleString('en-US')}.`;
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
    const result = calculateAddDays({
      amount,
      unit: input.unit,
      fromDate: input.fromDate,
      toDate: input.toDate,
      includeEndDate: input.includeEndDate,
      mode,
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
