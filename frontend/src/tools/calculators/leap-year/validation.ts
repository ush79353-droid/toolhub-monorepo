import {
  buildResult,
  buildSingleResult,
  getLeapYearRange,
} from './calculation';
import type {
  LeapYearFieldErrors,
  LeapYearInput,
  LeapYearResult,
  LeapYearRangeResult,
  LeapYearSingleResult,
} from './types';
import { MAX_YEAR, MIN_YEAR } from './types';

function parseYear(
  raw: string,
  emptyMessage: string
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { value: null, error: emptyMessage };
  if (!/^\d+$/.test(t)) {
    return { value: null, error: 'Please enter a whole number.' };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < MIN_YEAR || n > MAX_YEAR) {
    return {
      value: null,
      error: `Please enter a valid year (${MIN_YEAR}–${MAX_YEAR}).`,
    };
  }
  return { value: n };
}

export function evaluateLeapYear(input: LeapYearInput): {
  errors: LeapYearFieldErrors;
  result: LeapYearResult | null;
} {
  const errors: LeapYearFieldErrors = {};
  let single: LeapYearSingleResult | null = null;
  let range: LeapYearRangeResult | null = null;

  const yearRaw = input.year.trim();
  if (yearRaw !== '') {
    const y = parseYear(yearRaw, 'Please enter a valid year.');
    if (y.error) errors.year = y.error;
    else if (y.value != null) single = buildSingleResult(y.value);
  }

  const startRaw = input.startYear.trim();
  const endRaw = input.endYear.trim();
  if (startRaw !== '' || endRaw !== '') {
    const start = parseYear(startRaw, 'Start year is required.');
    const end = parseYear(endRaw, 'End year is required.');
    if (start.error) errors.startYear = start.error;
    if (end.error) errors.endYear = end.error;
    if (
      !errors.startYear &&
      !errors.endYear &&
      start.value != null &&
      end.value != null
    ) {
      if (start.value > end.value) {
        errors.range = 'Start year cannot be greater than end year.';
      } else {
        range = getLeapYearRange(start.value, end.value);
      }
    }
  }

  if (!single && !range) {
    return { errors, result: null };
  }

  return {
    errors,
    result: buildResult(single, range),
  };
}
