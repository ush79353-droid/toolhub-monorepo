import { BRAND_META, calculateMaxVaccineImmunity, parseIsoDate } from './calculation';
import type {
  MaxVaccineImmunityFieldErrors,
  MaxVaccineImmunityInput,
  MaxVaccineImmunityResult,
} from './types';

export interface MaxVaccineImmunityValidation {
  errors: MaxVaccineImmunityFieldErrors;
  result: MaxVaccineImmunityResult | null;
}

export function validateMaxVaccineImmunityInput(
  input: MaxVaccineImmunityInput,
): MaxVaccineImmunityValidation {
  const errors: MaxVaccineImmunityFieldErrors = {};
  const meta = BRAND_META[input.brand];

  if (input.firstDoseRaw.trim() === '') {
    return { errors: {}, result: null };
  }

  const first = parseIsoDate(input.firstDoseRaw);
  if (!first) {
    errors.firstDoseRaw = 'Enter a valid first-dose date.';
    return { errors, result: null };
  }

  const needsSecond =
    !meta.singleDose &&
    (meta.requiresSecondDateAlways || input.secondOnSchedule === 'no');

  let second: Date | null = null;
  if (needsSecond) {
    if (input.secondDoseRaw.trim() === '') {
      return { errors: {}, result: null };
    }
    second = parseIsoDate(input.secondDoseRaw);
    if (!second) {
      errors.secondDoseRaw = 'Enter a valid second-dose date.';
      return { errors, result: null };
    }
    if (second.getTime() < first.getTime()) {
      errors.secondDoseRaw = 'Second dose cannot be before the first dose.';
      return { errors, result: null };
    }
  }

  return {
    errors: {},
    result: calculateMaxVaccineImmunity({
      brand: input.brand,
      firstDose: first,
      secondOnSchedule: input.secondOnSchedule === 'yes',
      secondDose: second,
    }),
  };
}
