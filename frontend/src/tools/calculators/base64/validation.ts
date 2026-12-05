import {
  generateBase64Result,
  runBase64,
} from './calculation';
import type {
  B64FieldErrors,
  Base64Input,
  Base64Result,
} from './types';

export function evaluateBase64(input: Base64Input): {
  errors: B64FieldErrors;
  result: Base64Result | null;
} {
  const errors: B64FieldErrors = {};
  if (input.text === '') {
    return { errors, result: null };
  }
  const ran = runBase64(input.mode, input.text);
  if ('error' in ran) {
    errors.text = ran.error;
    return { errors, result: null };
  }
  return {
    errors,
    result: generateBase64Result(input.mode, ran.output),
  };
}
