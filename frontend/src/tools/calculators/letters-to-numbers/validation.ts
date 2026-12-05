import { convertLettersToNumbers } from './calculation';
import type {
  LettersToNumbersInput,
  LettersToNumbersResult,
  LtnFieldErrors,
} from './types';

export function evaluateLettersToNumbers(input: LettersToNumbersInput): {
  errors: LtnFieldErrors;
  result: LettersToNumbersResult | null;
} {
  const errors: LtnFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  const converted = convertLettersToNumbers(
    input.text,
    input.method,
    input.direction,
    input.separator,
    input.preserveSpaces
  );

  if ('error' in converted) {
    errors.text = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
