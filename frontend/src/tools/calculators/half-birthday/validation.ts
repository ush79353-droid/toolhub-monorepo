import { compareCalendarDates, isValidDate } from '../age/calculation';
import { getHalfBirthdayResult } from './calculation';
import type {
  HalfBirthdayFieldErrors,
  HalfBirthdayInput,
  HalfBirthdayResult,
} from './types';
import { localTodayIso } from './types';

export function validateBirthDateField(
  raw: string,
  todayIso: string
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please enter a date of birth.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid calendar date.' };
  }
  if (compareCalendarDates(trimmed, todayIso) > 0) {
    return { value: null, error: 'Date of birth cannot be in the future.' };
  }
  return { value: trimmed };
}

export function evaluateHalfBirthday(
  input: HalfBirthdayInput,
  todayIso = localTodayIso()
): {
  errors: HalfBirthdayFieldErrors;
  result: HalfBirthdayResult | null;
} {
  const errors: HalfBirthdayFieldErrors = {};
  const birth = validateBirthDateField(input.birthDate, todayIso);
  if (birth.error) errors.birthDate = birth.error;
  if (birth.value == null) return { errors, result: null };

  try {
    return {
      errors,
      result: getHalfBirthdayResult(birth.value, todayIso),
    };
  } catch {
    errors.form = 'Unable to calculate half birthday for this date.';
    return { errors, result: null };
  }
}
