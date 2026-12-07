import { calculateCatPregnancy, isValidIsoDate } from './calculation';
import type {
  CatPregnancyFieldErrors,
  CatPregnancyInput,
  CatPregnancyResult,
} from './types';

export interface CatPregnancyValidation {
  isValid: boolean;
  errors: CatPregnancyFieldErrors;
  result: CatPregnancyResult | null;
}

export function validateCatPregnancyInput(
  input: CatPregnancyInput,
): CatPregnancyValidation {
  const raw = input.matingDate.trim();
  if (raw === '') {
    return { isValid: false, errors: {}, result: null };
  }
  if (!isValidIsoDate(raw)) {
    return {
      isValid: false,
      errors: { matingDate: 'Enter a valid mating date.' },
      result: null,
    };
  }

  try {
    return {
      isValid: true,
      errors: {},
      result: calculateCatPregnancy(raw),
    };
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
