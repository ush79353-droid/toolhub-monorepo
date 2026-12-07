import { calculateDogCalorie } from './calculation';
import type {
  DogCalorieFieldErrors,
  DogCalorieInput,
  DogCalorieResult,
} from './types';

export interface DogCalorieValidation {
  isValid: boolean;
  errors: DogCalorieFieldErrors;
  result: DogCalorieResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateDogCalorieInput(
  input: DogCalorieInput,
): DogCalorieValidation {
  const w = parseNum(input.weightKg);
  if (w.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogCalorieFieldErrors = {};
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive weight (kg).';
  }

  const energy = parseNum(input.energyKcalPer100g);
  const days = parseNum(input.days);
  const needFood = input.showFoodAmount || input.showFoodEnergy;

  if (needFood && !energy.blank) {
    if (energy.invalid || energy.value === null || !(energy.value > 0)) {
      errors.energyKcalPer100g = 'Enter positive energy (kcal/100g).';
    }
  }
  if (input.showFoodAmount && !days.blank) {
    if (days.invalid || days.value === null || !(days.value > 0)) {
      errors.days = 'Enter a positive number of days.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogCalorie({
      activityId: input.activityId,
      weightKg: w.value!,
      energyKcalPer100g:
        needFood && !energy.blank && energy.value != null ? energy.value : null,
      days:
        input.showFoodAmount && !days.blank && days.value != null
          ? days.value
          : null,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
