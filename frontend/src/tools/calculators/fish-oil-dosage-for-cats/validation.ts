import { calculateFishOilDosageForCats } from './calculation';
import type {
  FishOilDosageForCatsFieldErrors,
  FishOilDosageForCatsInput,
  FishOilDosageForCatsResult,
} from './types';

export interface FishOilDosageForCatsValidation {
  isValid: boolean;
  errors: FishOilDosageForCatsFieldErrors;
  result: FishOilDosageForCatsResult | null;
}

export function validateFishOilDosageForCatsInput(
  input: FishOilDosageForCatsInput,
): FishOilDosageForCatsValidation {
  const cleaned = input.weightKg.trim().replace(/,/g, '');
  if (cleaned === '') return { isValid: false, errors: {}, result: null };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) {
    return {
      isValid: false,
      errors: { weightKg: 'Enter a positive weight in kg.' },
      result: null,
    };
  }
  try {
    const result = calculateFishOilDosageForCats({ weightKg: value });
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
