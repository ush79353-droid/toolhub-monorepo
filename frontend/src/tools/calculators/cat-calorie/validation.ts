import { calculateCatCalorie } from './calculation';
import type {
  CatCalorieFieldErrors,
  CatCalorieInput,
  CatCalorieResult,
} from './types';

export interface CatCalorieValidation {
  isValid: boolean;
  errors: CatCalorieFieldErrors;
  result: CatCalorieResult | null;
}

export function validateCatCalorieInput(
  input: CatCalorieInput,
): CatCalorieValidation {
  const cleaned = input.weightKg.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0) || value > 50) {
    return {
      isValid: false,
      errors: { weightKg: 'Enter a positive cat weight in kg (max 50).' },
      result: null,
    };
  }

  try {
    const result = calculateCatCalorie({
      weightKg: value,
      conditionId: input.conditionId,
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
