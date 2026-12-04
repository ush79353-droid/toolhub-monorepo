import { calculateAldreteScore, CATEGORIES } from './calculation';
import type { AldreteFieldErrors, AldreteInput, AldreteResult } from './types';
import { pointsFromSelect } from './calculation';

export interface AldreteValidation {
  isValid: boolean;
  errors: AldreteFieldErrors;
  result: AldreteResult | null;
  answeredCount: number;
}

export function validateAldreteInput(input: AldreteInput): AldreteValidation {
  let answeredCount = 0;
  for (const key of CATEGORIES) {
    const pts = pointsFromSelect(input[key]);
    if (pts !== null) answeredCount += 1;
    else if (input[key] !== '') {
      return {
        isValid: false,
        errors: { form: 'Each category must be 0, 1, or 2.' },
        result: null,
        answeredCount,
      };
    }
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < CATEGORIES.length) {
    return {
      isValid: false,
      errors: {},
      result: null,
      answeredCount,
    };
  }

  const result = calculateAldreteScore(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Select every category to compute the Aldrete score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
