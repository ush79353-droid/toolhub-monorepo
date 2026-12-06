import { calculateBims } from './calculation';
import type {
  BimsFieldErrors,
  BimsInput,
  BimsResult,
} from './types';
import { BIMS_FIELDS } from './types';

export interface BimsValidation {
  isValid: boolean;
  errors: BimsFieldErrors;
  result: BimsResult | null;
  answeredCount: number;
}

export function countAnswered(input: BimsInput): number {
  return BIMS_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateBimsInput(input: BimsInput): BimsValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < BIMS_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer every BIMS section to compute the total. An incomplete interview is not scored here (MDS code 99).',
      },
      result: null,
      answeredCount,
    };
  }

  const complete = BIMS_FIELDS.every((key) => input[key] !== null);
  if (!complete) {
    return {
      isValid: false,
      errors: {
        form: 'Answer every BIMS section to compute the total.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateBims(input as Required<BimsInput>);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute BIMS score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}