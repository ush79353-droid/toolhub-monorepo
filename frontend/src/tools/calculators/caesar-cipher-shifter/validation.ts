import { calculateCaesarCipher } from './calculation';
import {
  ALPHABET_OPTIONS,
  type CaesarCipherFieldErrors,
  type CaesarCipherInput,
  type CaesarCipherResult,
} from './types';

const MAX_MESSAGE = 20_000;

export function evaluateCaesarCipher(input: CaesarCipherInput): {
  errors: CaesarCipherFieldErrors;
  result: CaesarCipherResult | null;
} {
  const errors: CaesarCipherFieldErrors = {};

  if (!ALPHABET_OPTIONS.some((a) => a.id === input.alphabetId)) {
    errors.alphabetId = 'Select a valid alphabet.';
  }

  if (input.message.length > MAX_MESSAGE) {
    errors.message = `Message must be ${MAX_MESSAGE.toLocaleString('en-US')} characters or fewer.`;
  }

  const shiftRaw = String(input.shift).trim();
  if (!shiftRaw) {
    errors.shift = 'Enter a shift (order) value.';
  } else if (!/^-?\d+$/.test(shiftRaw)) {
    errors.shift = 'Enter an integer shift (negative values allowed).';
  } else {
    const n = Number(shiftRaw);
    if (!Number.isSafeInteger(n)) {
      errors.shift = 'Shift is out of safe integer range.';
    }
  }

  if (input.mode !== 'encode' && input.mode !== 'decode') {
    errors.form = 'Select Encode or Decode.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  // Empty message is valid → empty output
  try {
    return { errors, result: calculateCaesarCipher(input) };
  } catch {
    return {
      errors: { form: 'Unable to process with the current inputs.' },
      result: null,
    };
  }
}
