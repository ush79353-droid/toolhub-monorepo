import { generateGothicFontResult } from './calculation';
import type {
  GfFieldErrors,
  GothicFontInput,
  GothicFontResult,
} from './types';

/** Soft cap to keep UI responsive; characters beyond are still accepted but warned. */
export const SOFT_CHAR_LIMIT = 5000;

export function evaluateGothicFont(input: GothicFontInput): {
  errors: GfFieldErrors;
  result: GothicFontResult | null;
} {
  const errors: GfFieldErrors = {};
  const len = Array.from(input.text).length;

  if (len > SOFT_CHAR_LIMIT) {
    errors.form = `Text is very long (${len} characters). Conversion still runs, but consider shortening for best performance.`;
  }

  // Empty input → no fabricated output
  if (input.text.length === 0) {
    return { errors, result: null };
  }

  const result = generateGothicFontResult({
    text: input.text,
    bold: input.bold,
    style: input.style,
  });

  return { errors, result };
}
