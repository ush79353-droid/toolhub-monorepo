import {
  calculateAgeInDays,
  compareCalendarDates,
  isValidDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  AgeInDaysFieldErrors,
  AgeInDaysInput,
  AgeInDaysResult,
} from './types';

export function evaluateAgeInDays(input: AgeInDaysInput): {
  errors: AgeInDaysFieldErrors;
  result: AgeInDaysResult | null;
} {
  const errors: AgeInDaysFieldErrors = {};
  const today = localTodayIso();

  const dob = input.dateOfBirth.trim();
  const asOf = input.asOfDate.trim();

  if (!dob) {
    errors.dateOfBirth = 'Enter a date of birth.';
  } else if (!isValidDate(dob)) {
    errors.dateOfBirth = 'Enter a valid date of birth.';
  } else if (compareCalendarDates(dob, today) > 0) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!asOf) {
    errors.asOfDate = 'Enter a reference date.';
  } else if (!isValidDate(asOf)) {
    errors.asOfDate = 'Enter a valid reference date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.asOfDate &&
    dob &&
    asOf &&
    compareCalendarDates(asOf, dob) < 0
  ) {
    errors.asOfDate = 'Reference date cannot be before the date of birth.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors, result: calculateAgeInDays(dob, asOf) };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current dates.' },
      result: null,
    };
  }
}
