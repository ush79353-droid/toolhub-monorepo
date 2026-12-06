import { calculateBarthel } from './calculation';
import type {
  BarthelFieldErrors,
  BarthelInput,
  BarthelResult,
} from './types';
import { BARTHEL_ITEMS } from './types';

export interface BarthelValidation {
  isValid: boolean;
  errors: BarthelFieldErrors;
  result: BarthelResult | null;
  answeredCount: number;
}

export function countAnswered(input: BarthelInput): number {
  return BARTHEL_ITEMS.filter((key) => input[key] !== null).length;
}

export function validateBarthelInput(input: BarthelInput): BarthelValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < BARTHEL_ITEMS.length) {
    return {
      isValid: false,
      errors: { form: 'Select one option for each of the ten ADL items.' },
      result: null,
      answeredCount,
    };
  }

  const complete = BARTHEL_ITEMS.every((key) => input[key] !== null);
  if (!complete) {
    return {
      isValid: false,
      errors: { form: 'Select one option for each of the ten ADL items.' },
      result: null,
      answeredCount,
    };
  }

  const result = calculateBarthel(input as Required<BarthelInput>);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Barthel score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}