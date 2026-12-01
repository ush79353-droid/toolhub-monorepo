import { calculateBabyFormula, DAYS_PER_MONTH, ageToDays } from './calculation';
import type {
  BabyFormulaFieldErrors,
  BabyFormulaInput,
  BabyFormulaResult,
} from './types';

export interface BabyFormulaValidation {
  errors: BabyFormulaFieldErrors;
  result: BabyFormulaResult | null;
}

export function validateBabyFormulaInput(
  input: BabyFormulaInput,
): BabyFormulaValidation {
  const errors: BabyFormulaFieldErrors = {};
  const ageBlank = input.ageRaw.trim() === '';
  const weightBlank = input.weightRaw.trim() === '';

  if (ageBlank && weightBlank) {
    return { errors: {}, result: null };
  }

  let age: number | null = null;
  if (ageBlank) {
    errors.ageRaw = 'Enter baby’s age.';
  } else {
    age = Number(input.ageRaw);
    if (!Number.isFinite(age) || age <= 0) {
      errors.ageRaw = 'Enter a positive age.';
    } else {
      const days = ageToDays(age, input.ageUnit);
      if (days < 1 || days > 12 * DAYS_PER_MONTH + 1e-9) {
        errors.ageRaw = 'Guide applies from day 1 through 12 months.';
      }
    }
  }

  if (weightBlank) {
    errors.weightRaw = 'Enter baby’s weight.';
  } else {
    const w = Number(input.weightRaw);
    if (!Number.isFinite(w) || w <= 0) {
      errors.weightRaw = 'Enter a positive weight.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors: {}, result: calculateBabyFormula(input) };
}
