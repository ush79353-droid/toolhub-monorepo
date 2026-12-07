import { calculateBenadrylDosageCats } from './calculation';
import type {
  BenadrylDosageCatsFieldErrors,
  BenadrylDosageCatsInput,
  BenadrylDosageCatsResult,
} from './types';

export interface BenadrylDosageCatsValidation {
  isValid: boolean;
  errors: BenadrylDosageCatsFieldErrors;
  result: BenadrylDosageCatsResult | null;
}

export function validateBenadrylDosageCatsInput(
  input: BenadrylDosageCatsInput,
): BenadrylDosageCatsValidation {
  const cleaned = input.weightKg.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) {
    return {
      isValid: false,
      errors: { weightKg: 'Enter a positive weight in kg.' },
      result: null,
    };
  }

  try {
    const result = calculateBenadrylDosageCats({ weightKg: value });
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
