import { compareCalendarDates } from '../age/calculation';
import {
  calculateBirthday,
  isValidDate,
  validateBirthTime,
} from './calculation';
import type {
  BirthdayFieldErrors,
  BirthdayInput,
  BirthdayResult,
} from './types';
import { localTodayIso } from './types';

export function validateBirthDate(
  raw: string,
  todayIso = localTodayIso()
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please enter your date of birth.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid date.' };
  }
  if (compareCalendarDates(trimmed, todayIso) > 0) {
    return { value: null, error: 'Date of birth cannot be in the future.' };
  }
  return { value: trimmed };
}

export function validateReferenceDate(
  raw: string,
  birthIso: string | null
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please select a valid reference date.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please select a valid reference date.' };
  }
  if (birthIso && compareCalendarDates(trimmed, birthIso) < 0) {
    return {
      value: null,
      error: 'Reference date cannot be earlier than date of birth.',
    };
  }
  return { value: trimmed };
}

export function evaluateBirthday(
  input: BirthdayInput,
  todayIso = localTodayIso(),
  nowMs = Date.now()
): {
  errors: BirthdayFieldErrors;
  result: BirthdayResult | null;
} {
  const errors: BirthdayFieldErrors = {};
  const birth = validateBirthDate(input.birthDate, todayIso);
  if (birth.error) errors.birthDate = birth.error;

  const ref = validateReferenceDate(input.referenceDate, birth.value);
  if (ref.error) errors.referenceDate = ref.error;

  let birthTimeParsed:
    | { hours: number; minutes: number; seconds: number }
    | undefined;

  if (input.includeTime) {
    const t = validateBirthTime(input.birthTime);
    if (!t.ok) {
      errors.birthTime = t.error;
    } else {
      birthTimeParsed = {
        hours: t.hours,
        minutes: t.minutes,
        seconds: t.seconds,
      };
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    birth.value == null ||
    ref.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateBirthday(
        birth.value,
        ref.value,
        input.outputUnit,
        input.includeTime,
        birthTimeParsed,
        nowMs
      ),
    };
  } catch {
    errors.form = 'Please enter a valid date.';
    return { errors, result: null };
  }
}
