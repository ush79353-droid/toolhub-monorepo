import {
  calculateDaysOld,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  DaysOldFieldErrors,
  DaysOldInput,
  DaysOldResult,
} from './types';

export function evaluateDaysOld(input: DaysOldInput): {
  errors: DaysOldFieldErrors;
  result: DaysOldResult | null;
} {
  const errors: DaysOldFieldErrors = {};
  const today = localTodayIso();
  const dobIso = normalizeDate(input.dateOfBirth);
  const currentIso = normalizeDate(input.currentDate);

  if (!input.dateOfBirth.trim()) {
    errors.dateOfBirth = 'Enter a date of birth.';
  } else if (!dobIso) {
    errors.dateOfBirth = 'Enter a valid date of birth.';
  } else if (compareCalendarDates(dobIso, today) > 0) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!input.currentDate.trim()) {
    errors.currentDate = 'Enter a current (as-of) date.';
  } else if (!currentIso) {
    errors.currentDate = 'Enter a valid current date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.currentDate &&
    dobIso &&
    currentIso &&
    compareCalendarDates(currentIso, dobIso) < 0
  ) {
    errors.currentDate =
      'Current date cannot be earlier than the date of birth.';
  }

  if (Object.keys(errors).length > 0 || !dobIso || !currentIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDaysOld(dobIso, currentIso, input.unit),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate age for these dates.' },
      result: null,
    };
  }
}
