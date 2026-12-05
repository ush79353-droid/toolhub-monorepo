/**
 * Base64 Encoder & Decoder — UTF-8 text ↔ standard Base64 (not encryption).
 */

export const MODEL_NOTE =
  'Encode uses UTF-8 bytes → Base64. Decode validates the alphabet/padding, then TextDecoder UTF-8. Base64 is encoding, not encryption.';

export const DISCLAIMER =
  'Base64 is not encryption or confidentiality. Anyone can decode the output. Do not treat encoded text as protected.';

export const GUIDANCE_NOTE =
  'Choose Encode or Decode, enter text or Base64, and read the result. Example: hello → aGVsbG8=.';

export type Base64Mode = 'encode' | 'decode';

export interface Base64Input {
  mode: Base64Mode;
  text: string;
}

export interface Base64Result {
  mode: Base64Mode;
  output: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type B64FieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): Base64Input {
  return {
    mode: 'encode',
    text: '',
  };
}

export function createBlankInput(): Base64Input {
  return createEmptyInput();
}
