/**
 * Mirror Text Generator — reverse / Unicode mirror transforms.
 */

export const MODEL_NOTE =
  'Reverse modes reorder grapheme clusters safely. Mirror-character modes use a limited Unicode pair table—( ) [ ] { } < > / \\ b↔d p↔q and similar—then optionally reverse. Unsupported characters are kept as-is.';

export const DISCLAIMER =
  'Not every letter has a true horizontal Unicode mirror. Fonts and apps may render mirrored glyphs differently. Prefer plain text for accessibility-critical content.';

export const GUIDANCE_NOTE =
  'Type text, pick a transform mode, and copy the live result. Default mode: Reverse Text.';

export type MirrorMode =
  | 'reverse-text'
  | 'mirror-characters'
  | 'reverse-each-word'
  | 'reverse-word-order'
  | 'mirror-words-and-text';

export const MODE_OPTIONS: readonly {
  value: MirrorMode;
  label: string;
}[] = [
  { value: 'reverse-text', label: 'Reverse Text' },
  { value: 'mirror-characters', label: 'Mirror Characters' },
  { value: 'reverse-each-word', label: 'Reverse Each Word' },
  { value: 'reverse-word-order', label: 'Reverse Word Order' },
  { value: 'mirror-words-and-text', label: 'Mirror Words and Text' },
];

export interface MirrorTextInput {
  text: string;
  mode: MirrorMode;
}

export interface MirrorTextResult {
  mode: MirrorMode;
  output: string;
  inputGraphemes: number;
  outputGraphemes: number;
  wordCount: number;
  unsupportedMapped: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type MtFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): MirrorTextInput {
  return { text: '', mode: 'reverse-text' };
}

export function createBlankInput(): MirrorTextInput {
  return createEmptyInput();
}
