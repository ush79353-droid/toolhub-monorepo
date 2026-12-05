import {
  calculateCheck,
  calculateGenerate,
  defaultCheckPosition,
  defaultGeneratePosition,
  isBinaryMessage,
  normalizeBinaryMessage,
} from './calculation';
import type {
  OddParityBitFieldErrors,
  OddParityBitInput,
  OddParityBitResult,
} from './types';
import { MAX_BINARY_LENGTH } from './types';

function parsePosition(
  raw: string,
  min: number,
  max: number,
  emptyDefault: number
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: emptyDefault };
  if (!/^\d+$/.test(trimmed)) {
    return {
      value: null,
      error: 'Parity bit position must be a positive integer.',
    };
  }
  const n = Number(trimmed);
  if (!Number.isInteger(n) || n < min) {
    return {
      value: null,
      error: `Parity bit position must be an integer from ${min} to ${max}.`,
    };
  }
  if (n > max) {
    return {
      value: null,
      error: `Parity bit position must be between ${min} and ${max} for this message.`,
    };
  }
  return { value: n };
}

export function evaluateOddParityBit(input: OddParityBitInput): {
  errors: OddParityBitFieldErrors;
  result: OddParityBitResult | null;
} {
  const errors: OddParityBitFieldErrors = {};
  const message = normalizeBinaryMessage(input.message);

  if (!input.message.trim()) {
    errors.message = 'Enter a binary message.';
  } else if (!isBinaryMessage(message)) {
    errors.message = 'Message may contain only binary digits 0 and 1.';
  } else if (message.length > MAX_BINARY_LENGTH) {
    errors.message = `Message must be at most ${MAX_BINARY_LENGTH} bits.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (input.mode === 'generate') {
    const maxPos = message.length + 1;
    const pos = parsePosition(
      input.position,
      1,
      maxPos,
      defaultGeneratePosition(message.length)
    );
    if (pos.error) errors.position = pos.error;
    if (Object.keys(errors).length > 0 || pos.value == null) {
      return { errors, result: null };
    }
    return {
      errors,
      result: calculateGenerate(message, pos.value),
    };
  }

  const maxPos = message.length;
  const pos = parsePosition(
    input.position,
    1,
    maxPos,
    defaultCheckPosition(message.length)
  );
  if (pos.error) errors.position = pos.error;
  if (Object.keys(errors).length > 0 || pos.value == null) {
    return { errors, result: null };
  }
  return {
    errors,
    result: calculateCheck(message, pos.value),
  };
}
