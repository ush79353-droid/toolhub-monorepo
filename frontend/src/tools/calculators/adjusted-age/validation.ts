import { calculateAdjustedAge } from './calculation';
import { isValidIsoDate } from '../edd/calculation';
import type {
  AdjustedAgeFieldErrors,
  AdjustedAgeInput,
  AdjustedAgeResult,
} from './types';

export interface AdjustedAgeValidation {
  errors: AdjustedAgeFieldErrors;
  result: AdjustedAgeResult | null;
}

export function validateAdjustedAgeInput(
  input: AdjustedAgeInput,
): AdjustedAgeValidation {
  const errors: AdjustedAgeFieldErrors = {};

  if (!input.currentDate.trim()) {
    errors.currentDate = 'Enter the current date.';
  } else if (!isValidIsoDate(input.currentDate.trim())) {
    errors.currentDate = 'Use a valid date.';
  }

  if (!input.birthDate.trim()) {
    errors.birthDate = 'Enter the birth date.';
  } else if (!isValidIsoDate(input.birthDate.trim())) {
    errors.birthDate = 'Use a valid date.';
  }

  if (input.method === 'gestational') {
    if (input.gestationalWeeks == null) {
      errors.gestationalWeeks = 'Enter gestational age in weeks.';
    } else if (
      !Number.isFinite(input.gestationalWeeks) ||
      input.gestationalWeeks < 0 ||
      input.gestationalWeeks > 45
    ) {
      errors.gestationalWeeks = 'Weeks must be between 0 and 45.';
    }
    if (input.gestationalDays == null) {
      errors.gestationalDays = 'Enter extra days (0–6).';
    } else if (
      !Number.isInteger(input.gestationalDays) ||
      input.gestationalDays < 0 ||
      input.gestationalDays > 6
    ) {
      errors.gestationalDays = 'Days must be a whole number 0–6.';
    }
  } else if (!input.dueDate.trim()) {
    errors.dueDate = 'Enter the due date.';
  } else if (!isValidIsoDate(input.dueDate.trim())) {
    errors.dueDate = 'Use a valid date.';
  }

  if (
    !errors.currentDate &&
    !errors.birthDate &&
    input.currentDate.trim() &&
    input.birthDate.trim() &&
    isValidIsoDate(input.currentDate.trim()) &&
    isValidIsoDate(input.birthDate.trim()) &&
    input.birthDate.trim() > input.currentDate.trim()
  ) {
    errors.birthDate = 'Birth date cannot be after the current date.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors: {}, result: calculateAdjustedAge(input) };
}
