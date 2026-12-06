import { calculateMorse } from './calculation';
import type {
  MorseFieldErrors,
  MorseInput,
  MorseResult,
} from './types';
import { MORSE_FIELDS } from './types';

export interface MorseValidation {
  isValid: boolean;
  errors: MorseFieldErrors;
  result: MorseResult | null;
  answeredCount: number;
}

export function countAnswered(input: MorseInput): number {
  return MORSE_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateMorseInput(input: MorseInput): MorseValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < MORSE_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Answer all six Morse Fall Scale items to compute the total and risk category.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateMorse(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Morse Fall Scale score.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
