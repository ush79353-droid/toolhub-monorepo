/**
 * Text → Binary converter. Reuses text-to-hexadecimal encoders (no BOM).
 */

import type { TextEncoding } from '@/tools/calculators/text-to-hexadecimal/types';

export type { TextEncoding };

export type SeparatorPreset =
  | 'space'
  | 'none'
  | 'comma'
  | 'hyphen'
  | 'custom';

export const DISCLAIMER =
  'Conversion runs locally in your browser. UTF-16 / UTF-16LE / UTF-16BE results never include a byte-order mark (BOM). Windows-1252 rejects characters it cannot represent.';

export const MODEL_NOTE =
  'Text is encoded to bytes (same engines as Text-to-Hexadecimal), then each byte is shown as exactly eight bits. “UTF-16” matches UTF-16LE with no BOM.';

export const GUIDANCE_NOTE =
  'Type or paste text, pick an encoding and separator — binary updates as you type.';

export const ENCODING_OPTIONS: readonly {
  id: TextEncoding;
  label: string;
  hint: string;
}[] = [
  {
    id: 'utf-8',
    label: 'UTF-8 — Unicode (most common)',
    hint: 'Variable-length Unicode; recommended for most text and emojis.',
  },
  {
    id: 'utf-16',
    label: 'UTF-16',
    hint: 'Same as UTF-16LE here — little-endian code units, no BOM.',
  },
  {
    id: 'utf-16le',
    label: 'UTF-16LE',
    hint: 'Little-endian UTF-16, no BOM.',
  },
  {
    id: 'utf-16be',
    label: 'UTF-16BE',
    hint: 'Big-endian UTF-16, no BOM.',
  },
  {
    id: 'windows-1252',
    label: 'Windows-1252',
    hint: 'Legacy Western European; unsupported characters error.',
  },
];

export const SEPARATOR_OPTIONS: readonly {
  id: SeparatorPreset;
  label: string;
}[] = [
  { id: 'space', label: 'Empty space' },
  { id: 'none', label: 'No separator' },
  { id: 'comma', label: 'Comma' },
  { id: 'hyphen', label: 'Hyphen' },
  { id: 'custom', label: 'Custom separator' },
];

export interface TextToBinaryInput {
  text: string;
  encoding: TextEncoding;
  separator: SeparatorPreset;
  customSeparator: string;
}

export interface TextToBinaryResult {
  binary: string;
  bytes: number[];
  byteCount: number;
  bitCount: number;
  characterCount: number;
  codePointCount: number;
  encoding: TextEncoding;
  separatorLabel: string;
  empty: boolean;
  summaryText: string;
}

export interface TextToBinaryFieldErrors {
  form?: string;
  text?: string;
  customSeparator?: string;
}

export function createDefaultInput(): TextToBinaryInput {
  return {
    text: '',
    encoding: 'utf-8',
    separator: 'space',
    customSeparator: '|',
  };
}

export function createBlankInput(): TextToBinaryInput {
  return createDefaultInput();
}

export function createEmptyInput(): TextToBinaryInput {
  return createDefaultInput();
}
