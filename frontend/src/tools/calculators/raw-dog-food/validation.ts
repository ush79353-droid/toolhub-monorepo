import { calculateRawDogFood } from './calculation';
import type {
  RawDogFoodFieldErrors,
  RawDogFoodInput,
  RawDogFoodResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateRawDogFoodInput(input: RawDogFoodInput): {
  errors: RawDogFoodFieldErrors;
  result: RawDogFoodResult | null;
} {
  const errors: RawDogFoodFieldErrors = {};
  if (parseNum(input.bodyWeightKg) === null || (parseNum(input.bodyWeightKg) ?? 0) <= 0) {
    errors.bodyWeightKg = 'Enter body weight.';
  }
  if (input.lifeStage === 'puppy') {
    if (parseNum(input.ageMonths) === null || (parseNum(input.ageMonths) ?? -1) < 0) {
      errors.ageMonths = 'Enter age in months.';
    }
  }
  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateRawDogFood(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
