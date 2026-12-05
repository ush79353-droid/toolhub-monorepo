import { calculateUpsideDownText } from './calculation';
import {
  MAX_INPUT_CHARS,
  type UpsideDownFieldErrors,
  type UpsideDownTextInput,
  type UpsideDownTextResult,
} from './types';

export function evaluateUpsideDownText(input: UpsideDownTextInput): {
  errors: UpsideDownFieldErrors;
  result: UpsideDownTextResult | null;
} {
  const errors: UpsideDownFieldErrors = {};
  const codePoints = [...input.text].length;

  if (codePoints > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit. Shorten the input — nothing was truncated automatically.`;
    return {
      errors,
      result: {
        originalText: input.text,
        transformedText: '',
        mode: input.mode,
        characterCount: codePoints,
        graphemeCount: 0,
        wordCount: 0,
        unsupportedCharacterCount: 0,
        truncatedRejected: true,
        modelNote: '',
      },
    };
  }

  const result = calculateUpsideDownText({
    text: input.text,
    mode: input.mode,
  });

  return { errors, result };
}
