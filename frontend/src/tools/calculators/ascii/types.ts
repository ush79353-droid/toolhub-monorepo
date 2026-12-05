/**
 * ASCII Converter — text ↔ ASCII codes (decimal / binary / octal / hex).
 * Standard ASCII is 0–127. Extended (128–255) only when encoding mode allows it.
 */

export const MODEL_NOTE =
  'Standard ASCII uses codes 0–127. Encode maps each character’s code; decode parses space/comma-separated values in the selected base. Extended 128–255 is optional and not universal “ASCII”.';

export const DISCLAIMER =
  'Standard ASCII is a 7-bit set (0–127). Unicode characters outside that range are rejected in ASCII mode. Extended bytes (ISO-8859-1) are labeled separately—not as classic ASCII.';

export const GUIDANCE_NOTE =
  'Choose Encode or Decode, pick the number base, and enter text or ASCII values. Spaces and newlines are preserved. Defaults: Encode · Decimal · space separator.';

export type AsciiMode = 'encode' | 'decode';
export type AsciiBase = 'decimal' | 'binary' | 'octal' | 'hex';
export type AsciiSeparator = 'space' | 'comma' | 'newline' | 'none';
export type HexCase = 'upper' | 'lower';
/** ascii = 0–127 only; extended = 0–255 (ISO-8859-1 code units via charCodeAt). */
export type CharsetMode = 'ascii' | 'extended';

export interface AsciiInput {
  mode: AsciiMode;
  text: string;
  /** Encode: output base. Decode: input base. */
  base: AsciiBase;
  separator: AsciiSeparator;
  hexCase: HexCase;
  hexPrefix: boolean;
  charset: CharsetMode;
}

export interface AsciiCharRow {
  char: string;
  display: string;
  decimal: number;
  binary: string;
  octal: string;
  hex: string;
}

export interface AsciiResult {
  mode: AsciiMode;
  base: AsciiBase;
  output: string;
  decodedText: string | null;
  rows: AsciiCharRow[];
  tableTsv: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type AsciiFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): AsciiInput {
  return {
    mode: 'encode',
    text: '',
    base: 'decimal',
    separator: 'space',
    hexCase: 'upper',
    hexPrefix: false,
    charset: 'ascii',
  };
}

export function createBlankInput(): AsciiInput {
  return createEmptyInput();
}
