import { calculateSobriety, isValidIsoDate } from './calculation';
import type {
  SobrietyFieldErrors,
  SobrietyInput,
  SobrietyResult,
} from './types';

export type SobrietyValidation = {
  errors: SobrietyFieldErrors;
  result: SobrietyResult | null;
};

export function validateSobrietyInput(input: SobrietyInput): SobrietyValidation {
  const errors: SobrietyFieldErrors = {};

  if (input.sobrietyDateIso.trim() === '') {
    errors.sobrietyDateIso = 'Enter your sobriety date.';
  } else if (!isValidIsoDate(input.sobrietyDateIso)) {
    errors.sobrietyDateIso = 'Enter a valid sobriety date.';
  }

  if (input.currentDateIso.trim() === '') {
    errors.currentDateIso = 'Enter the current date.';
  } else if (!isValidIsoDate(input.currentDateIso)) {
    errors.currentDateIso = 'Enter a valid current date.';
  }

  if (!errors.sobrietyDateIso && !errors.currentDateIso) {
    const start = input.sobrietyDateIso.trim();
    const end = input.currentDateIso.trim();
    if (end < start) {
      errors.form = 'Current date cannot be before the sobriety date.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateSobriety(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate sobriety duration.' },
      result: null,
    };
  }

  return { errors, result };
}
