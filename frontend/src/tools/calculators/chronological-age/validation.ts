import { compareCalendarDates, isValidDate } from '../age/calculation';
import { calculateChronologicalAge } from './calculation';
import type {
  ChronologicalAgeFieldErrors,
  ChronologicalAgeInput,
  ChronologicalAgeResult,
} from './types';
import { localTodayIso } from './types';

export function validateDateOfBirth(
  raw: string,
  todayIso = localTodayIso()
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please enter your date of birth.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter a valid date of birth.' };
  }
  if (compareCalendarDates(trimmed, todayIso) > 0) {
    return { value: null, error: 'Date of birth cannot be in the future.' };
  }
  return { value: trimmed };
}

export function validateComparisonDate(
  raw: string,
  birthIso: string | null
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Please select a comparison date.' };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please select a valid comparison date.' };
  }
  if (birthIso && compareCalendarDates(trimmed, birthIso) < 0) {
    return {
      value: null,
      error: 'Comparison date cannot be earlier than date of birth.',
    };
  }
  return { value: trimmed };
}

export function evaluateChronologicalAge(
  input: ChronologicalAgeInput,
  todayIso = localTodayIso()
): {
  errors: ChronologicalAgeFieldErrors;
  result: ChronologicalAgeResult | null;
} {
  const errors: ChronologicalAgeFieldErrors = {};
  const birth = validateDateOfBirth(input.dateOfBirth, todayIso);
  if (birth.error) errors.dateOfBirth = birth.error;

  const comparison = validateComparisonDate(
    input.comparisonDate,
    birth.value
  );
  if (comparison.error) errors.comparisonDate = comparison.error;

  if (
    Object.keys(errors).length > 0 ||
    birth.value == null ||
    comparison.value == null
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateChronologicalAge(birth.value, comparison.value),
    };
  } catch {
    errors.form = 'Please check the selected dates.';
    return { errors, result: null };
  }
}
