import { calculateBraden } from './calculation';
import type {
  BradenFieldErrors,
  BradenInput,
  BradenResult,
} from './types';
import { BRADEN_FIELDS } from './types';

export interface BradenValidation {
  isValid: boolean;
  errors: BradenFieldErrors;
  result: BradenResult | null;
  answeredCount: number;
}

export function countAnswered(input: BradenInput): number {
  return BRADEN_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateBradenInput(input: BradenInput): BradenValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < BRADEN_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Select an option in all six Braden subscales to compute the total and risk group.',
      },
      result: null,
      answeredCount,
    };
  }

  const complete = BRADEN_FIELDS.every((key) => input[key] !== null);
  if (!complete) {
    return {
      isValid: false,
      errors: {
        form: 'Select an option in all six Braden subscales to compute the total.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateBraden(input as Required<BradenInput>);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Braden score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}