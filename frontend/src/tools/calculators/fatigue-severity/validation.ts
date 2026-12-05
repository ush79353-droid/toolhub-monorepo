import { calculateFss, ITEMS, pointsFromAnswer } from './calculation';
import type { FssFieldErrors, FssInput, FssResult } from './types';

export interface FssValidation {
  isValid: boolean;
  errors: FssFieldErrors;
  result: FssResult | null;
  answeredCount: number;
}

export function validateFssInput(input: FssInput): FssValidation {
  let answeredCount = 0;
  for (const key of ITEMS) {
    if (pointsFromAnswer(input[key]) !== null) answeredCount += 1;
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < ITEMS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateFss(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer every statement (1–7).' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
