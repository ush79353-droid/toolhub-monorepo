/**
 * Binary to Text Converter — 8-bit bytes → text via UTF-8 / ASCII / Latin-1 / Windows-1252.
 */

export const MODEL_NOTE =
  'Binary is split into 8-bit bytes, then decoded with the selected encoding. UTF-8 may use multi-byte sequences. Incomplete or non-binary input is rejected.';

export const DISCLAIMER =
  'Encoding must match how the bytes were produced. Wrong encoding yields wrong text. Malformed UTF-8 is reported—not silently replaced.';

export const GUIDANCE_NOTE =
  'Paste 0/1 bits as space- or newline-separated bytes (or a continuous string whose length is a multiple of 8). Default encoding: UTF-8.';

export type BinaryEncoding =
  | 'utf-8'
  | 'ascii'
  | 'iso-8859-1'
  | 'windows-1252';

export const ENCODING_OPTIONS: readonly {
  value: BinaryEncoding;
  label: string;
}[] = [
  { value: 'utf-8', label: 'UTF-8 Unicode (most common one)' },
  { value: 'ascii', label: 'ASCII' },
  { value: 'iso-8859-1', label: 'ISO-8859-1 (Latin-1)' },
  { value: 'windows-1252', label: 'Windows-1252' },
];

export interface BinaryToTextInput {
  binary: string;
  encoding: BinaryEncoding;
}

export interface BinaryToTextResult {
  encoding: BinaryEncoding;
  bytes: string[];
  decimals: number[];
  text: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BttFieldErrors = {
  form?: string;
  binary?: string;
};

export function createEmptyInput(): BinaryToTextInput {
  return {
    binary: '',
    encoding: 'utf-8',
  };
}

export function createBlankInput(): BinaryToTextInput {
  return createEmptyInput();
}
