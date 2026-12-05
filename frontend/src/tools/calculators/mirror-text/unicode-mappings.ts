/**
 * Legitimate horizontal-mirror Unicode pairs only.
 * Unsupported letters stay unchanged — do not invent lookalikes.
 */
export const MIRROR_MAP: Readonly<Record<string, string>> = {
  '(': ')',
  ')': '(',
  '[': ']',
  ']': '[',
  '{': '}',
  '}': '{',
  '<': '>',
  '>': '<',
  '/': '\\',
  '\\': '/',
  b: 'd',
  d: 'b',
  p: 'q',
  q: 'p',
};
