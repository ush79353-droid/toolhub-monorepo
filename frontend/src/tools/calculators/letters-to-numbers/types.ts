/**
 * Letters to Numbers Converter — A1Z26, A0Z25, reversed, ASCII, hex, binary, T9.
 */

export const MODEL_NOTE =
  'Alphabet methods map A–Z only (case-insensitive). ASCII/hex/binary use character code units 0–255. T9 reverse is ambiguous—digits map to letter sets, not unique words.';

export const DISCLAIMER =
  'Educational encodings. T9 reverse cannot uniquely restore text. ASCII here means code units 0–255 (Latin-1 style), not full Unicode UTF-8 multibyte sequences.';

export const GUIDANCE_NOTE =
  'Enter text (or numbers for reverse), pick an encoding and direction. Spaces between words are preserved when enabled. Default: A1Z26 · Letters → Numbers.';

export type EncodingMethod =
  | 'a1z26'
  | 'a0z25'
  | 'reversed'
  | 'ascii'
  | 'hex-ascii'
  | 'binary-ascii'
  | 'telephone';

export type ConvertDirection = 'letters-to-numbers' | 'numbers-to-letters';

export type OutputSeparator = 'hyphen' | 'space' | 'comma';

export const ENCODING_OPTIONS: readonly {
  value: EncodingMethod;
  label: string;
}[] = [
  { value: 'a1z26', label: 'A1Z26 Cipher (A=1, Z=26)' },
  { value: 'a0z25', label: 'Zero-Based Indexing (A=0, Z=25)' },
  { value: 'reversed', label: 'Reversed Alphabet (A=26, Z=1)' },
  { value: 'ascii', label: 'ASCII' },
  { value: 'hex-ascii', label: 'Hex ASCII' },
  { value: 'binary-ascii', label: 'Binary ASCII' },
  { value: 'telephone', label: 'Telephone Letters (T9)' },
];

export const SEPARATOR_OPTIONS: readonly {
  value: OutputSeparator;
  label: string;
}[] = [
  { value: 'hyphen', label: 'Hyphen (-)' },
  { value: 'space', label: 'Space' },
  { value: 'comma', label: 'Comma' },
];

export interface LettersToNumbersInput {
  text: string;
  method: EncodingMethod;
  direction: ConvertDirection;
  separator: OutputSeparator;
  preserveSpaces: boolean;
}

export interface LettersToNumbersResult {
  method: EncodingMethod;
  direction: ConvertDirection;
  output: string;
  note: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type LtnFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): LettersToNumbersInput {
  return {
    text: '',
    method: 'a1z26',
    direction: 'letters-to-numbers',
    separator: 'hyphen',
    preserveSpaces: true,
  };
}

export function createBlankInput(): LettersToNumbersInput {
  return createEmptyInput();
}
