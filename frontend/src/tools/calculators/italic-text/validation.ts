import { calculateItalicText } from './calculation';
import {
  MAX_INPUT_CHARS,
  type ItalicTextFieldErrors,
  type ItalicTextInput,
  type ItalicTextResult,
} from './types';

export function evaluateItalicText(input: ItalicTextInput): {
  errors: ItalicTextFieldErrors;
  result: ItalicTextResult | null;
} {
  const errors: ItalicTextFieldErrors = {};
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

  const result = calculateItalicText({
    text: input.text,
    search: input.search,
    favoritesOnly: input.favoritesOnly,
    favoriteIds: input.favoriteIds,
  });

  return { errors, result };
}
