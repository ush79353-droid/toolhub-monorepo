import { calculateVaccineEfficacy } from './calculation';
import type {
  VaccineEfficacyFieldErrors,
  VaccineEfficacyInput,
  VaccineEfficacyResult,
} from './types';

export type VaccineEfficacyValidation = {
  errors: VaccineEfficacyFieldErrors;
  result: VaccineEfficacyResult | null;
};

export function validateVaccineEfficacyInput(
  input: VaccineEfficacyInput,
): VaccineEfficacyValidation {
  const errors: VaccineEfficacyFieldErrors = {};

  if (input.populationRaw.trim() === '') {
    errors.populationRaw = 'Enter a population size.';
  } else {
    const n = Number(input.populationRaw);
    if (!Number.isFinite(n) || n < 0 || n > 1_000_000_000) {
      errors.populationRaw = 'Enter a valid non-negative population.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateVaccineEfficacy(input);
  if (!result) {
    return { errors: { form: 'Unable to calculate.' }, result: null };
  }

  return { errors, result };
}
