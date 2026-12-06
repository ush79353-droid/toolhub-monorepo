import { calculateGad7 } from './calculation';
import type {
  Gad7FieldErrors,
  Gad7Input,
  Gad7Result,
} from './types';
import { GAD7_FIELDS } from './types';

export interface Gad7Validation {
  isValid: boolean;
  errors: Gad7FieldErrors;
  result: Gad7Result | null;
  answeredCount: number;
}

export function countAnswered(input: Gad7Input): number {
  return GAD7_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateGad7Input(input: Gad7Input): Gad7Validation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < GAD7_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer all seven GAD-7 items to compute the total score. No option is preselected.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateGad7(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute GAD-7 score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}