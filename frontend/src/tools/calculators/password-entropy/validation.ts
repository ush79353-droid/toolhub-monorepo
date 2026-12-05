import { convertPasswordEntropy, getCharacterPool } from './calculation';
import type {
  PasswordEntropyInput,
  PasswordEntropyResult,
  PeFieldErrors,
} from './types';

export function evaluatePasswordEntropy(input: PasswordEntropyInput): {
  errors: PeFieldErrors;
  result: PasswordEntropyResult | null;
} {
  const errors: PeFieldErrors = {};

  const lengthRaw = input.length.trim();
  if (lengthRaw === '') {
    return { errors, result: null };
  }

  if (!/^\d+$/.test(lengthRaw)) {
    errors.length = 'Password length must be a positive whole number.';
    return { errors, result: null };
  }

  const length = Number(lengthRaw);
  if (!Number.isInteger(length) || length <= 0) {
    errors.length = 'Password length must be greater than zero.';
    return { errors, result: null };
  }
  if (length > 10_000) {
    errors.length = 'Password length must be 10,000 or less.';
    return { errors, result: null };
  }

  const { size } = getCharacterPool(input);
  if (size === 0) {
    errors.pool =
      'Enable at least one character category or add custom characters.';
    return { errors, result: null };
  }

  return {
    errors,
    result: convertPasswordEntropy(input, length),
  };
}
