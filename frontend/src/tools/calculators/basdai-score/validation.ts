import {
  calculateBasdaiFromInput,
  parseScore,
  QUESTIONS,
} from './calculation';
import type { BasdaiFieldErrors, BasdaiInput, BasdaiResult } from './types';

export interface BasdaiValidation {
  isValid: boolean;
  errors: BasdaiFieldErrors;
  result: BasdaiResult | null;
  answeredCount: number;
}

export function validateBasdaiInput(input: BasdaiInput): BasdaiValidation {
  let answeredCount = 0;
  for (const key of QUESTIONS) {
    const n = parseScore(input[key]);
    if (n !== null) answeredCount += 1;
    else if (input[key] !== '') {
      return {
        isValid: false,
        errors: { form: 'Each answer must be an integer from 0 to 10.' },
        result: null,
        answeredCount,
      };
    }
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < QUESTIONS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateBasdaiFromInput(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer all six questions for a BASDAI score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
