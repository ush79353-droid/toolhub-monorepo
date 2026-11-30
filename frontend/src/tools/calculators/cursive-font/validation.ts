import { calculateCursiveFont } from './calculation';
import {
  MAX_INPUT_CHARS,
  type CursiveFontFieldErrors,
  type CursiveFontInput,
  type CursiveFontResult,
} from './types';

export function evaluateCursiveFont(input: CursiveFontInput): {
  errors: CursiveFontFieldErrors;
  result: CursiveFontResult | null;
} {
  const errors: CursiveFontFieldErrors = {};
  const codePoints = [...input.text].length;

  if (codePoints > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit. Shorten the input — nothing was truncated automatically.`;
    return {
      errors,
      result: {
        rows: [],
        allRows: [],
        charCount: input.text.length,
        codePointCount: codePoints,
        truncatedRejected: true,
        isSample: false,
        modelNote: '',
      },
    };
  }

  const result = calculateCursiveFont({
    text: input.text,
    search: input.search,
    filter: input.filter,
    favoriteIds: input.favoriteIds,
  });

  return { errors, result };
}
