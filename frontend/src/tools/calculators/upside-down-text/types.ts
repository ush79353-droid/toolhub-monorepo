/**
 * Upside-Down Text Generator — Unicode lookalike flip (not CSS rotate).
 */

export type TextOrderMode = 'normal' | 'reversed';

export const MAX_INPUT_CHARS = 8_000;

export const MODEL_NOTE =
  'Outputs use visually similar Unicode characters—not a true 180° glyph rotation or CSS transform. Many letters have no perfect flip; unsupported graphemes are kept as-is. Rendering varies by font and app. Prefer plain text for accessibility-critical content.';

export interface UpsideDownTextInput {
  text: string;
  mode: TextOrderMode;
}

export interface UpsideDownTextResult {
  originalText: string;
  transformedText: string;
  mode: TextOrderMode;
  characterCount: number;
  graphemeCount: number;
  wordCount: number;
  unsupportedCharacterCount: number;
  truncatedRejected: boolean;
  modelNote: string;
}

export type UpsideDownFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): UpsideDownTextInput {
  return {
    text: '',
    mode: 'reversed',
  };
}

export function createBlankInput(): UpsideDownTextInput {
  return createEmptyInput();
}

export const EXAMPLE_TEXT = 'Hello Omega Calculators!';

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello Omega…', text: EXAMPLE_TEXT },
  { id: 'ex2', label: 'Hello World!', text: 'Hello World!' },
  {
    id: 'ex3',
    label: 'Multiline',
    text: 'Flip me\nupside down',
  },
] as const;
