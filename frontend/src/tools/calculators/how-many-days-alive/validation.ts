import {
  calculateDaysAlive,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  DaysAliveFieldErrors,
  DaysAliveInput,
  DaysAliveResult,
} from './types';

export function evaluateDaysAlive(input: DaysAliveInput): {
  errors: DaysAliveFieldErrors;
  result: DaysAliveResult | null;
} {
  const errors: DaysAliveFieldErrors = {};
  const today = localTodayIso();
  const dobIso = normalizeDate(input.dateOfBirth);
  const onIso = normalizeDate(input.calculateOn);

  if (!input.dateOfBirth.trim()) {
    errors.dateOfBirth = 'Please enter your date of birth.';
  } else if (!dobIso) {
    errors.dateOfBirth = 'Please enter a valid date.';
  } else if (compareCalendarDates(dobIso, today) > 0) {
    errors.dateOfBirth = 'Birth date cannot be in the future.';
  }

  if (!input.calculateOn.trim()) {
    errors.calculateOn = 'Please enter a calculation date.';
  } else if (!onIso) {
    errors.calculateOn = 'Please enter a valid date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.calculateOn &&
    dobIso &&
    onIso &&
    compareCalendarDates(onIso, dobIso) < 0
  ) {
    errors.calculateOn =
      'Calculation date cannot be earlier than your birth date.';
  }

  if (Object.keys(errors).length > 0 || !dobIso || !onIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateDaysAlive(dobIso, onIso),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate days alive for these dates.' },
      result: null,
    };
  }
}
