import { convertNumbersToLetters } from './calculation';
import type {
  NumbersToLettersInput,
  NumbersToLettersResult,
  NtlFieldErrors,
} from './types';

export function evaluateNumbersToLetters(input: NumbersToLettersInput): {
  errors: NtlFieldErrors;
  result: NumbersToLettersResult | null;
} {
  const errors: NtlFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  const converted = convertNumbersToLetters(
    input.text,
    input.method,
    input.letterCase,
    input.separator
  );

  if ('error' in converted) {
    errors.text = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
