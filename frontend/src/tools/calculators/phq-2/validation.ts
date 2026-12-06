import { calculatePhq2 } from './calculation';
import type {
  Phq2FieldErrors,
  Phq2Input,
  Phq2Result,
} from './types';
import { PHQ2_FIELDS } from './types';

export interface Phq2Validation {
  isValid: boolean;
  errors: Phq2FieldErrors;
  result: Phq2Result | null;
  answeredCount: number;
}

export function countAnswered(input: Phq2Input): number {
  return PHQ2_FIELDS.filter((key) => input[key] !== null).length;
}

export function validatePhq2Input(input: Phq2Input): Phq2Validation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < PHQ2_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer both PHQ-2 items to compute the total score. No option is preselected.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculatePhq2(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute PHQ-2 score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}