/**
 * Text → Hexadecimal converter (UTF-8 / UTF-16 / Windows-1252).
 * No BOM is written for any encoding.
 */

export type TextEncoding =
  | 'utf-8'
  | 'utf-16'
  | 'utf-16le'
  | 'utf-16be'
  | 'windows-1252';

export type SeparatorPreset =
  | 'space'
  | 'none'
  | 'comma'
  | 'hyphen'
  | 'colon'
  | 'custom';

export const DISCLAIMER =
  'Conversion runs locally in your browser. UTF-16 / UTF-16LE / UTF-16BE results never include a byte-order mark (BOM). Windows-1252 rejects characters it cannot represent.';

export const MODEL_NOTE =
  'UTF-8 uses TextEncoder. UTF-16 family encodes Unicode code points to 16-bit units (surrogate pairs for supplementary characters) as LE or BE bytes with no BOM — “UTF-16” matches UTF-16LE. Windows-1252 uses an explicit code-page map.';

export const GUIDANCE_NOTE =
  'Type or paste text, pick an encoding and separator — hex updates as you type.';

export const ENCODING_OPTIONS: readonly {
  id: TextEncoding;
  label: string;
  hint: string;
}[] = [
  {
    id: 'utf-8',
    label: 'UTF-8',
    hint: 'Variable-length Unicode (recommended).',
  },
  {
    id: 'utf-16',
    label: 'UTF-16',
    hint: 'Same as UTF-16LE in this tool — little-endian, no BOM.',
  },
  {
    id: 'utf-16le',
    label: 'UTF-16LE',
    hint: 'Little-endian code units, no BOM.',
  },
  {
    id: 'utf-16be',
    label: 'UTF-16BE',
    hint: 'Big-endian code units, no BOM.',
  },
  {
    id: 'windows-1252',
    label: 'Windows-1252',
    hint: 'Legacy Western European single-byte; unsupported chars error.',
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
  { id: 'colon', label: 'Colon' },
  { id: 'custom', label: 'Custom separator' },
];

export interface TextToHexInput {
  text: string;
  encoding: TextEncoding;
  separator: SeparatorPreset;
  customSeparator: string;
}

export interface TextToHexResult {
  hex: string;
  bytes: number[];
  byteCount: number;
  characterCount: number;
  codePointCount: number;
  encoding: TextEncoding;
  separatorLabel: string;
  empty: boolean;
  summaryText: string;
}

export interface TextToHexFieldErrors {
  form?: string;
  text?: string;
  customSeparator?: string;
}

export function createDefaultInput(): TextToHexInput {
  return {
    text: '',
    encoding: 'utf-8',
    separator: 'space',
    customSeparator: '|',
  };
}

export function createBlankInput(): TextToHexInput {
  return createDefaultInput();
}

export function createEmptyInput(): TextToHexInput {
  return createDefaultInput();
}
