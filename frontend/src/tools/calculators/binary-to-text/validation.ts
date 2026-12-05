import {
  convertBinaryToText,
  generateBinaryToTextResult,
} from './calculation';
import type {
  BinaryToTextInput,
  BinaryToTextResult,
  BttFieldErrors,
} from './types';

export function evaluateBinaryToText(input: BinaryToTextInput): {
  errors: BttFieldErrors;
  result: BinaryToTextResult | null;
} {
  const errors: BttFieldErrors = {};

  if (input.binary.trim() === '') {
    return { errors, result: null };
  }

  const converted = convertBinaryToText(input.binary, input.encoding);
  if ('error' in converted) {
    errors.binary = converted.error;
    return { errors, result: null };
  }

  return {
    errors,
    result: generateBinaryToTextResult(
      input.encoding,
      converted.text,
      converted.bytes,
      converted.decimals
    ),
  };
}
