import {
  calculateAgeInSeconds,
  compareCalendarDates,
  isValidDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  AgeInSecondsFieldErrors,
  AgeInSecondsInput,
  AgeInSecondsResult,
} from './types';

export function evaluateAgeInSeconds(input: AgeInSecondsInput): {
  errors: AgeInSecondsFieldErrors;
  result: AgeInSecondsResult | null;
} {
  const errors: AgeInSecondsFieldErrors = {};
  const today = localTodayIso();

  const dob = input.dateOfBirth.trim();
  const current = input.currentDate.trim();

  if (!dob) {
    errors.dateOfBirth = 'Enter a date of birth.';
  } else if (!isValidDate(dob)) {
    errors.dateOfBirth = 'Enter a valid date of birth.';
  } else if (compareCalendarDates(dob, today) > 0) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!current) {
    errors.currentDate = 'Enter a current/reference date.';
  } else if (!isValidDate(current)) {
    errors.currentDate = 'Enter a valid reference date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.currentDate &&
    dob &&
    current &&
    compareCalendarDates(current, dob) < 0
  ) {
    errors.currentDate =
      'Current date cannot be before the date of birth.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors, result: calculateAgeInSeconds(dob, current) };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current dates.' },
      result: null,
    };
  }
}
