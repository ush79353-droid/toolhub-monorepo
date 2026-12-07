import { calculateCatQualityOfLife } from './calculation';
import type {
  CatQualityOfLifeFieldErrors,
  CatQualityOfLifeInput,
  CatQualityOfLifeResult,
} from './types';

export interface CatQualityOfLifeValidation {
  isValid: boolean;
  errors: CatQualityOfLifeFieldErrors;
  result: CatQualityOfLifeResult | null;
}

export function validateCatQualityOfLifeInput(
  input: CatQualityOfLifeInput,
): CatQualityOfLifeValidation {
  try {
    const result = calculateCatQualityOfLife(input);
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
