import { generateVigenereResult, normalizeKey } from './calculation';
import type {
  VigFieldErrors,
  VigenereInput,
  VigenereResult,
} from './types';

export function evaluateVigenere(input: VigenereInput): {
  errors: VigFieldErrors;
  result: VigenereResult | null;
} {
  const errors: VigFieldErrors = {};
  const keyNormalized = normalizeKey(input.key);
  const keyTrimmed = input.key.trim();

  if (input.text === '') {
    if (keyTrimmed !== '' && !keyNormalized) {
      errors.key =
        'Key must contain at least one English letter. Digits and symbols alone are not valid.';
    }
    return { errors, result: null };
  }

  if (keyTrimmed === '') {
    errors.key = 'Enter an encryption key with at least one letter (A–Z).';
    return { errors, result: null };
  }

  if (!keyNormalized) {
    errors.key =
      'Key must contain at least one English letter. Digits and symbols alone are not valid.';
    return { errors, result: null };
  }

  return {
    errors,
    result: generateVigenereResult(
      input.text,
      keyNormalized,
      input.mode
    ),
  };
}
