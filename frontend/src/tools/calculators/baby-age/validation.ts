import {
  calculateBabyAge,
  isValidDate,
} from './calculation';
import { compareCalendarDates } from '../age/calculation';
import type {
  BabyAgeFieldErrors,
  BabyAgeInput,
  BabyAgeResult,
} from './types';
import { localTodayIso } from './types';

export function evaluateBabyAge(
  input: BabyAgeInput,
  asOfIso = localTodayIso()
): {
  errors: BabyAgeFieldErrors;
  result: BabyAgeResult | null;
} {
  const errors: BabyAgeFieldErrors = {};
  const birth = input.birthDate.trim();

  if (!birth) {
    errors.birthDate = "Please enter your baby's birthdate.";
  } else if (!isValidDate(birth)) {
    errors.birthDate = 'Please select a valid calendar date.';
  } else if (compareCalendarDates(birth, asOfIso) > 0) {
    errors.birthDate = 'The birthdate cannot be in the future.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateBabyAge(birth, asOfIso),
    };
  } catch {
    errors.form = 'Please check the selected date.';
    return { errors, result: null };
  }
}
