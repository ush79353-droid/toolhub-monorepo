import { isValidDate } from '../age/calculation';
import {
  calculateDateAddSubtract,
  calculateDateDaysMode,
  calculateDateDifferenceMode,
} from './calculation';
import type {
  DateCalculatorInput,
  DateCalculatorResult,
  DateFieldErrors,
} from './types';
import { MAX_UNIT } from './types';

export function validateDate(raw: string, label: string): {
  value: string | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: `Please select a valid ${label}.` };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: `Please select a valid ${label}.` };
  }
  return { value: trimmed };
}

function validateUnit(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { value: null, error: `Please enter a valid number of ${label}.` };
  }
  if (!/^\d+$/.test(trimmed)) {
    if (trimmed.startsWith('-')) {
      return { value: null, error: 'Values cannot be negative.' };
    }
    return { value: null, error: 'Please enter whole numbers only.' };
  }
  const n = Number(trimmed);
  if (!Number.isSafeInteger(n) || n < 0) {
    return { value: null, error: 'Values cannot be negative.' };
  }
  if (n > MAX_UNIT) {
    return {
      value: null,
      error: `Please enter ${label} of ${MAX_UNIT.toLocaleString('en-US')} or less.`,
    };
  }
  return { value: n };
}

export function evaluateDateCalculator(input: DateCalculatorInput): {
  errors: DateFieldErrors;
  result: DateCalculatorResult | null;
} {
  const errors: DateFieldErrors = {};
  const start = validateDate(input.startDate, 'start date');
  if (start.error) errors.startDate = start.error;

  if (input.mode === 'difference') {
    const end = validateDate(input.endDate, 'end date');
    if (end.error) errors.endDate = end.error;
    if (Object.keys(errors).length > 0 || start.value == null || end.value == null) {
      return { errors, result: null };
    }
    try {
      return {
        errors,
        result: calculateDateDifferenceMode(
          start.value,
          end.value,
          input.includeEndDate
        ),
      };
    } catch {
      errors.form = 'Please check the selected dates.';
      return { errors, result: null };
    }
  }

  if (input.mode === 'days') {
    const days = validateUnit(input.daysOnly, 'days');
    if (days.error) errors.daysOnly = days.error;
    if (Object.keys(errors).length > 0 || start.value == null || days.value == null) {
      return { errors, result: null };
    }
    try {
      return {
        errors,
        result: calculateDateDaysMode(start.value, input.operation, days.value),
      };
    } catch {
      errors.form = 'The calculated date is outside the supported date range.';
      return { errors, result: null };
    }
  }

  // add-subtract
  const years = validateUnit(input.years, 'years');
  if (years.error) errors.years = years.error;
  const months = validateUnit(input.months, 'months');
  if (months.error) errors.months = months.error;
  const weeks = validateUnit(input.weeks, 'weeks');
  if (weeks.error) errors.weeks = weeks.error;
  const days = validateUnit(input.days, 'days');
  if (days.error) errors.days = days.error;

  if (
    Object.keys(errors).length > 0 ||
    start.value == null ||
    years.value == null ||
    months.value == null ||
    weeks.value == null ||
    days.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDateAddSubtract(
        start.value,
        input.operation,
        years.value,
        months.value,
        weeks.value,
        days.value
      ),
    };
  } catch {
    errors.form = 'The calculated date is outside the supported date range.';
    return { errors, result: null };
  }
}
