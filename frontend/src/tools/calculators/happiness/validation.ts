import { calculateHappiness } from './calculation';
import type { ShsFieldErrors, ShsInput, ShsResult } from './types';
import { SHS_FIELDS } from './types';

export interface ShsValidation {
  isValid: boolean;
  errors: ShsFieldErrors;
  result: ShsResult | null;
  answeredCount: number;
}

export function countAnswered(input: ShsInput): number {
  return SHS_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateHappinessInput(input: ShsInput): ShsValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < SHS_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer all four SHS items to compute your mean score. Each item defaults to Select.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateHappiness(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Subjective Happiness Scale score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}