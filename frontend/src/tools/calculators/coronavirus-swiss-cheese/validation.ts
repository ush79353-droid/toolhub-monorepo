import { calculateCoronavirusSwissCheese } from './calculation';
import type {
  CoronavirusSwissCheeseFieldErrors,
  CoronavirusSwissCheeseInput,
  CoronavirusSwissCheeseResult,
} from './types';

export interface CoronavirusSwissCheeseValidation {
  errors: CoronavirusSwissCheeseFieldErrors;
  result: CoronavirusSwissCheeseResult;
}

/** Radios always answered (defaults No / under6ft). Always produces feedback. */
export function validateCoronavirusSwissCheeseInput(
  input: CoronavirusSwissCheeseInput,
): CoronavirusSwissCheeseValidation {
  return { errors: {}, result: calculateCoronavirusSwissCheese(input) };
}
