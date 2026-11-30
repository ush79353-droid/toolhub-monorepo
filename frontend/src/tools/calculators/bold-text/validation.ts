import { calculateBoldText } from './calculation';
import {
  MAX_INPUT_CHARS,
  type BoldTextFieldErrors,
  type BoldTextInput,
  type BoldTextResult,
} from './types';

export function evaluateBoldText(input: BoldTextInput): {
  errors: BoldTextFieldErrors;
  result: BoldTextResult | null;
} {
  const errors: BoldTextFieldErrors = {};
  const codePoints = [...input.text].length;

  if (codePoints > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit. Shorten the input — nothing was truncated automatically.`;
    return {
      errors,
      result: {
        rows: [],
        charCount: input.text.length,
        codePointCount: codePoints,
        truncatedRejected: true,
        modelNote: '',
      },
    };
  }

  const result = calculateBoldText({
    text: input.text,
    search: input.search,
    filter: input.filter,
    favoritesOnly: input.favoritesOnly,
    favoriteIds: input.favoriteIds,
  });

  return { errors, result };
}
