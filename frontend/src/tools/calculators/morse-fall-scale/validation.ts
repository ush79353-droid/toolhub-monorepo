import { calculateMorse } from './calculation';
import type {
  MorseFieldErrors,
  MorseInput,
  MorseResult,
} from './types';
import { MORSE_CHOICE_FIELDS, MORSE_FIELDS } from './types';

/** Unchecked tick items count as no (0) once all choice groups are selected. */
export function coalesceMorseInput(input: MorseInput): MorseInput {
  const choicesComplete = MORSE_CHOICE_FIELDS.every((key) => input[key] !== null);
  if (!choicesComplete) return input;
  return {
    ...input,
    historyOfFalling: input.historyOfFalling ?? false,
    secondaryDiagnosis: input.secondaryDiagnosis ?? false,
    intravenousTherapy: input.intravenousTherapy ?? false,
  };
}

export interface MorseValidation {
  isValid: boolean;
  errors: MorseFieldErrors;
  result: MorseResult | null;
  answeredCount: number;
}

export function countAnswered(input: MorseInput): number {
  const coalesced = coalesceMorseInput(input);
  return MORSE_FIELDS.filter((key) => coalesced[key] !== null).length;
}

export function validateMorseInput(input: MorseInput): MorseValidation {
  const coalesced = coalesceMorseInput(input);
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < MORSE_FIELDS.length) {
    return {
      isValid: false,
      errors: {
        form: 'Select ambulatory aid, gait, and mental status. Tick factors that apply; unchecked items count as no.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateMorse(coalesced);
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
