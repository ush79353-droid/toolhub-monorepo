import { calculateEpds } from './calculation';
import type {
  EpdsFieldErrors,
  EpdsInput,
  EpdsResult,
} from './types';
import { EPDS_FIELDS } from './types';

export interface EpdsValidation {
  isValid: boolean;
  errors: EpdsFieldErrors;
  result: EpdsResult | null;
  answeredCount: number;
}

export function countAnswered(input: EpdsInput): number {
  return EPDS_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateEpdsInput(input: EpdsInput): EpdsValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < EPDS_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer all 10 EPDS items to compute the total score. No option is preselected.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateEpds(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute EPDS score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}