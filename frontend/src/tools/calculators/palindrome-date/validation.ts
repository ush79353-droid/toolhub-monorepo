import { findPalindromeDates, parseIso } from './calculation';
import type {
  PalindromeDateFieldErrors,
  PalindromeDateInput,
  PalindromeDateResult,
} from './types';

export function isValidCalendarIso(iso: string): boolean {
  return parseIso(iso) != null;
}

export function validatePalindromeDateInput(
  input: PalindromeDateInput
): PalindromeDateFieldErrors {
  const errors: PalindromeDateFieldErrors = {};
  const start = input.startDate.trim();
  const end = input.endDate.trim();

  if (start === '') {
    errors.startDate = 'Please enter a starting date.';
  } else if (!isValidCalendarIso(start)) {
    errors.startDate = 'Please enter a valid starting date.';
  }

  if (end === '') {
    errors.endDate = 'Please enter an ending date.';
  } else if (!isValidCalendarIso(end)) {
    errors.endDate = 'Please enter a valid ending date.';
  }

  if (!errors.startDate && !errors.endDate && start > end) {
    errors.form =
      'Starting date cannot be later than ending date. Adjust the range.';
  }

  return errors;
}

export function hasFieldErrors(errors: PalindromeDateFieldErrors): boolean {
  return Boolean(errors.form || errors.startDate || errors.endDate);
}

export function evaluatePalindromeDate(input: PalindromeDateInput): {
  errors: PalindromeDateFieldErrors;
  result: PalindromeDateResult | null;
} {
  const start = input.startDate.trim();
  const end = input.endDate.trim();

  if (start === '' && end === '') {
    return { errors: {}, result: null };
  }

  const errors = validatePalindromeDateInput(input);
  if (hasFieldErrors(errors)) {
    return { errors, result: null };
  }

  try {
    return {
      errors: {},
      result: findPalindromeDates(
        start,
        end,
        input.dateFormat,
        input.yearFormat
      ),
    };
  } catch {
    return {
      errors: { form: 'Unable to search this date range. Check your dates.' },
      result: null,
    };
  }
}
