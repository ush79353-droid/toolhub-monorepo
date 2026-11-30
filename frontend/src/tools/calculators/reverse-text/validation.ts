/**
 * Reverse Text — validate length; empty is valid (no output).
 */

import { MAX_INPUT_CHARS, computeReverseText } from './calculation';
import type {
  ReverseTextFieldErrors,
  ReverseTextInput,
  ReverseTextResult,
} from './types';

export function validateReverseTextInputs(input: ReverseTextInput): {
  ok: boolean;
  errors: ReverseTextFieldErrors;
} {
  const errors: ReverseTextFieldErrors = {};
  if (input.text.length > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the maximum of ${MAX_INPUT_CHARS.toLocaleString('en-US')} characters. Shorten your input — it is not truncated automatically.`;
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateReverseText(input: ReverseTextInput): {
  errors: ReverseTextFieldErrors;
  result: ReverseTextResult | null;
} {
  const { ok, errors } = validateReverseTextInputs(input);
  if (!ok) return { errors, result: null };

  const result = computeReverseText({
    text: input.text,
    mode: input.mode,
    showPalindrome: input.showPalindrome,
    ignoreCase: input.ignoreCase,
    ignoreSpaces: input.ignoreSpaces,
    ignorePunctuation: input.ignorePunctuation,
    normalizeUnicode: input.normalizeUnicode,
  });
  return { errors: {}, result };
}
