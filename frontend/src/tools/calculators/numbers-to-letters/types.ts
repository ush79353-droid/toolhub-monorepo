/**
 * Numbers to Letters Converter — A1Z26, A0Z25, reverse, ASCII, hex, binary, T9, periodic.
 */

export const MODEL_NOTE =
  'Alphabet methods map positions to A–Z. ASCII/hex/binary decode byte sequences (UTF-8 for multi-byte). T9 is ambiguous—digits expand to letter sets. Periodic mode returns element symbols by atomic number.';

export const DISCLAIMER =
  'Educational encodings. T9 cannot uniquely restore words. Periodic symbols are chemistry notation, not an alphabet cipher. Hex/binary UTF-8 may fail on malformed byte sequences.';

export const GUIDANCE_NOTE =
  'Enter numbers (spaces, commas, or newlines), pick an encoding and letter case/separator. Default: A1Z26.';

export type NtlEncodingMethod =
  | 'a1z26'
  | 'a0z25'
  | 'reversed'
  | 'ascii'
  | 'hex-ascii'
  | 'binary-ascii'
  | 'telephone'
  | 'periodic';

export type LetterCase = 'upper' | 'lower' | 'as-is';

export type OutputSeparator = 'none' | 'space' | 'hyphen' | 'comma';

export const ENCODING_OPTIONS: readonly {
  value: NtlEncodingMethod;
  label: string;
}[] = [
  { value: 'a1z26', label: 'A1Z26 — Alphabet positions' },
  { value: 'a0z25', label: 'A0Z25 — Zero-based indexing' },
  { value: 'reversed', label: 'Reverse alphabet' },
  { value: 'ascii', label: 'ASCII' },
  { value: 'hex-ascii', label: 'Hex ASCII' },
  { value: 'binary-ascii', label: 'Binary ASCII' },
  { value: 'telephone', label: 'Telephone keypad (T9)' },
  { value: 'periodic', label: 'Periodic table notation' },
];

export const CASE_OPTIONS: readonly {
  value: LetterCase;
  label: string;
}[] = [
  { value: 'upper', label: 'Uppercase' },
  { value: 'lower', label: 'Lowercase' },
  { value: 'as-is', label: 'As decoded' },
];

export const SEPARATOR_OPTIONS: readonly {
  value: OutputSeparator;
  label: string;
}[] = [
  { value: 'none', label: 'Continuous' },
  { value: 'space', label: 'Space' },
  { value: 'hyphen', label: 'Hyphen (-)' },
  { value: 'comma', label: 'Comma' },
];

export interface NumbersToLettersInput {
  text: string;
  method: NtlEncodingMethod;
  letterCase: LetterCase;
  separator: OutputSeparator;
}

export interface NumbersToLettersResult {
  method: NtlEncodingMethod;
  output: string;
  note: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type NtlFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): NumbersToLettersInput {
  return {
    text: '',
    method: 'a1z26',
    letterCase: 'upper',
    separator: 'none',
  };
}

export function createBlankInput(): NumbersToLettersInput {
  return createEmptyInput();
}

/** Methods where letter-case formatting applies. */
export function methodUsesLetterCase(_method: NtlEncodingMethod): boolean {
  return true;
}

/** Methods where joining letters with a custom separator is meaningful. */
export function methodUsesSeparator(method: NtlEncodingMethod): boolean {
  return (
    method === 'a1z26' ||
    method === 'a0z25' ||
    method === 'reversed' ||
    method === 'periodic'
  );
}
