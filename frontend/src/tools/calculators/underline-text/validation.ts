import { calculateUnderlineText } from './calculation';
import {
  MAX_INPUT_CHARS,
  type UnderlineFieldErrors,
  type UnderlineTextInput,
  type UnderlineTextResult,
} from './types';

export function evaluateUnderlineText(input: UnderlineTextInput): {
  errors: UnderlineFieldErrors;
  result: UnderlineTextResult | null;
} {
  const errors: UnderlineFieldErrors = {};
  const codePoints = [...input.text].length;

  if (codePoints > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit. Shorten the input — nothing was truncated automatically.`;
    return {
      errors,
      result: {
        originalText: input.text,
        displaySource: '',
        variants: [],
        characterCount: codePoints,
        graphemeCount: 0,
        wordCount: 0,
        truncatedRejected: true,
        modelNote: '',
      },
    };
  }

  const result = calculateUnderlineText({
    text: input.text,
    caseMode: input.caseMode,
    underlineSpacesOverride: input.underlineSpacesOverride,
  });

  return { errors, result };
}
