import {
  calculateBergFromInput,
  ITEMS,
  parseItem,
} from './calculation';
import type { BergFieldErrors, BergInput, BergResult } from './types';

export interface BergValidation {
  isValid: boolean;
  errors: BergFieldErrors;
  result: BergResult | null;
  answeredCount: number;
}

export function validateBergInput(input: BergInput): BergValidation {
  let answeredCount = 0;
  for (const key of ITEMS) {
    const n = parseItem(input[key]);
    if (n !== null) answeredCount += 1;
    else if (input[key] !== '') {
      return {
        isValid: false,
        errors: { form: 'Each item must be scored 0–4.' },
        result: null,
        answeredCount,
      };
    }
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < ITEMS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateBergFromInput(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Score all 14 items to compute the Berg total.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
