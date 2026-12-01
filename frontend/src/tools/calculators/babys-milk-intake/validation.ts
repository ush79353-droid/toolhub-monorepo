import { calculateBabysMilkIntake, weightToKg } from './calculation';
import type {
  BabysMilkIntakeFieldErrors,
  BabysMilkIntakeInput,
  BabysMilkIntakeResult,
} from './types';

export interface BabysMilkIntakeValidation {
  errors: BabysMilkIntakeFieldErrors;
  result: BabysMilkIntakeResult | null;
}

export function validateBabysMilkIntakeInput(
  input: BabysMilkIntakeInput,
): BabysMilkIntakeValidation {
  const errors: BabysMilkIntakeFieldErrors = {};
  const weightBlank = input.weightRaw.trim() === '';
  const feedsBlank = input.feedingsRaw.trim() === '';

  if (weightBlank) {
    return { errors: {}, result: null };
  }

  const w = Number(input.weightRaw);
  if (!Number.isFinite(w) || w <= 0) {
    errors.weightRaw = 'Enter a positive weight.';
    return { errors, result: null };
  }

  let feedings: number | null = null;
  if (!feedsBlank) {
    const f = Number(input.feedingsRaw);
    if (!Number.isFinite(f) || f <= 0) {
      errors.feedingsRaw = 'Enter a positive number of feedings.';
      return { errors, result: null };
    }
    feedings = f;
  }

  const kg = weightToKg(w, input.weightUnit);
  return {
    errors: {},
    result: calculateBabysMilkIntake(input, kg, feedings),
  };
}
