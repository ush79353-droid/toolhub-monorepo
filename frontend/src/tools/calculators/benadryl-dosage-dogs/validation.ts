import { calculateBenadrylDosageDogs } from './calculation';
import type {
  BenadrylDosageDogsFieldErrors,
  BenadrylDosageDogsInput,
  BenadrylDosageDogsResult,
} from './types';

export interface BenadrylDosageDogsValidation {
  isValid: boolean;
  errors: BenadrylDosageDogsFieldErrors;
  result: BenadrylDosageDogsResult | null;
}

export function validateBenadrylDosageDogsInput(
  input: BenadrylDosageDogsInput,
): BenadrylDosageDogsValidation {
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
    const result = calculateBenadrylDosageDogs({ weightKg: value });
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
