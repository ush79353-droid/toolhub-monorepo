import {
  calculateHowOldWasI,
  compareCalendarDates,
  normalizeDate,
} from './calculation';
import { localTodayIso } from './types';
import type {
  HowOldWasIFieldErrors,
  HowOldWasIInput,
  HowOldWasIResult,
} from './types';

export function evaluateHowOldWasI(input: HowOldWasIInput): {
  errors: HowOldWasIFieldErrors;
  result: HowOldWasIResult | null;
} {
  const errors: HowOldWasIFieldErrors = {};
  const today = localTodayIso();
  const dobIso = normalizeDate(input.dateOfBirth);
  const onIso = normalizeDate(input.calculateOn);

  if (!input.dateOfBirth.trim()) {
    errors.dateOfBirth = 'Please enter your date of birth.';
  } else if (!dobIso) {
    errors.dateOfBirth = 'Please select a valid date.';
  } else if (compareCalendarDates(dobIso, today) > 0) {
    errors.dateOfBirth = 'Birth date cannot be in the future.';
  }

  if (!input.calculateOn.trim()) {
    errors.calculateOn = 'Please select a calculation date.';
  } else if (!onIso) {
    errors.calculateOn = 'Please select a valid date.';
  }

  if (
    !errors.dateOfBirth &&
    !errors.calculateOn &&
    dobIso &&
    onIso &&
    compareCalendarDates(onIso, dobIso) < 0
  ) {
    errors.calculateOn =
      'Please select a calculation date after your birth date.';
  }

  if (Object.keys(errors).length > 0 || !dobIso || !onIso) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateHowOldWasI(dobIso, onIso, input.format),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate age for these dates.' },
      result: null,
    };
  }
}
