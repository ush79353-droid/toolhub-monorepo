import { compareCalendarDates, isValidDate } from '../age/calculation';
import { calculateGraduationYear } from './calculation';
import { getJurisdiction } from './jurisdictions';
import type {
  GraduationByBirthdayInput,
  GraduationByBirthdayResult,
  GraduationFieldErrors,
} from './types';
import { localTodayIso } from './types';

export function validateJurisdictionField(
  raw: string
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please choose a state or district.' };
  }
  if (!getJurisdiction(trimmed)) {
    return { value: null, error: 'Please choose a supported jurisdiction.' };
  }
  return { value: trimmed };
}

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

export function evaluateGraduation(
  input: GraduationByBirthdayInput,
  todayIso = localTodayIso()
): {
  errors: GraduationFieldErrors;
  result: GraduationByBirthdayResult | null;
} {
  const errors: GraduationFieldErrors = {};
  const jurisdiction = validateJurisdictionField(input.jurisdictionId);
  if (jurisdiction.error) errors.jurisdictionId = jurisdiction.error;
  const birth = validateBirthDateField(input.birthDate, todayIso);
  if (birth.error) errors.birthDate = birth.error;

  if (jurisdiction.value == null || birth.value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateGraduationYear(birth.value, jurisdiction.value),
    };
  } catch {
    errors.form = 'Unable to estimate graduation year for these inputs.';
    return { errors, result: null };
  }
}
