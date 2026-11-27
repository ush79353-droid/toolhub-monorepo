import { calculateVision2020 } from './calculation';
import type {
  Vision2020FieldErrors,
  Vision2020Input,
  Vision2020Result,
} from './types';

export interface Vision2020Validation {
  errors: Vision2020FieldErrors;
  result: Vision2020Result | null;
}

export function validateVision2020Input(
  input: Vision2020Input,
): Vision2020Validation {
  const errors: Vision2020FieldErrors = {};

  if (input.smoking !== 'never') {
    if (input.cigarettesPerDay == null) {
      errors.cigarettesPerDay = 'Enter cigarettes per day (or 0).';
    } else if (
      !Number.isFinite(input.cigarettesPerDay) ||
      input.cigarettesPerDay < 0
    ) {
      errors.cigarettesPerDay = 'Cigarettes per day must be ≥ 0.';
    }

    if (input.smokingYears == null) {
      errors.smokingYears = 'Enter years smoked (or 0).';
    } else if (
      !Number.isFinite(input.smokingYears) ||
      input.smokingYears < 0
    ) {
      errors.smokingYears = 'Smoking years must be ≥ 0.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors: {}, result: calculateVision2020(input) };
}
