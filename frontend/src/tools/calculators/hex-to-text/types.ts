/**
 * Hex-to-Text Converter — hex bytes → text via UTF-8 / ASCII / Latin-1 / UTF-16 / Windows-1252.
 */

export const MODEL_NOTE =
  'Hex digits are paired into bytes, then decoded with the selected encoding. UTF-8 and UTF-16 may use multi-byte sequences. Incomplete or non-hex input is rejected.';

export const DISCLAIMER =
  'Encoding must match how the bytes were produced. Wrong encoding yields wrong text. Malformed UTF-8/UTF-16 is reported—not silently replaced.';

export const GUIDANCE_NOTE =
  'Paste hexadecimal bytes (pairs of 0–9 / A–F). Spaces, newlines, colons, commas, dashes, and optional 0x prefixes are allowed. Default encoding: UTF-8.';

export type HexEncoding =
  | 'utf-8'
  | 'ascii'
  | 'iso-8859-1'
  | 'utf-16le'
  | 'utf-16be'
  | 'windows-1252';

export const ENCODING_OPTIONS: readonly {
  value: HexEncoding;
  label: string;
}[] = [
  { value: 'utf-8', label: 'UTF-8 Unicode (most common one)' },
  { value: 'ascii', label: 'ASCII' },
  { value: 'iso-8859-1', label: 'ISO-8859-1 (Latin-1)' },
  { value: 'utf-16le', label: 'UTF-16LE' },
  { value: 'utf-16be', label: 'UTF-16BE' },
  { value: 'windows-1252', label: 'Windows-1252' },
];

export interface HexToTextInput {
  hex: string;
  encoding: HexEncoding;
}

export interface HexToTextResult {
  encoding: HexEncoding;
  pairs: string[];
  decimals: number[];
  text: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type HttFieldErrors = {
  form?: string;
  hex?: string;
};

export function createEmptyInput(): HexToTextInput {
  return {
    hex: '',
    encoding: 'utf-8',
  };
}

export function createBlankInput(): HexToTextInput {
  return createEmptyInput();
}
