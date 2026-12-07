import { calculateDogFood } from './calculation';
import type {
  DogFoodFieldErrors,
  DogFoodInput,
  DogFoodResult,
} from './types';

export interface DogFoodValidation {
  isValid: boolean;
  errors: DogFoodFieldErrors;
  result: DogFoodResult | null;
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

export function validateDogFoodInput(input: DogFoodInput): DogFoodValidation {
  const w = parseNum(input.weightKg);
  if (w.blank) return { isValid: false, errors: {}, result: null };

  const errors: DogFoodFieldErrors = {};
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive weight (kg).';
  }
  const cup = parseNum(input.caloriesPerCup);
  if (input.showFeeding && !cup.blank) {
    if (cup.invalid || cup.value === null || !(cup.value > 0)) {
      errors.caloriesPerCup = 'Enter positive kcal per cup.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDogFood({
      typeId: input.typeId,
      weightKg: w.value!,
      caloriesPerCup:
        input.showFeeding && !cup.blank && cup.value != null ? cup.value : null,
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
