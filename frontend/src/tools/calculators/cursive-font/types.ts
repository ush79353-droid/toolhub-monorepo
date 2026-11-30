/**
 * Cursive Font Generator — Unicode script/italic/decorative styles (not CSS fonts).
 */

export type StyleCategory =
  | 'all'
  | 'cursive'
  | 'italic'
  | 'decorative'
  | 'other'
  | 'favorites';

export type CursiveStyleId =
  | 'bold-script'
  | 'script'
  | 'italic-serif'
  | 'bold-italic-serif'
  | 'italic-sans'
  | 'bold-italic-sans'
  | 'bold-serif'
  | 'double-struck'
  | 'fraktur'
  | 'bold-fraktur'
  | 'monospace'
  | 'sans'
  | 'bold-sans'
  | 'fullwidth'
  | 'circled'
  | 'parenthesized'
  | 'small-caps'
  | 'superscript'
  | 'underline'
  | 'strikethrough';

export interface CursiveStyleMeta {
  id: CursiveStyleId;
  label: string;
  description: string;
  category: 'cursive' | 'italic' | 'decorative' | 'other';
  keywords: string;
}

export const STYLE_META: readonly CursiveStyleMeta[] = [
  {
    id: 'bold-script',
    label: 'Bold Script',
    description: 'Mathematical bold script (closest to “bold cursive” Unicode)',
    category: 'cursive',
    keywords: 'cursive script bold calligraphy',
  },
  {
    id: 'script',
    label: 'Script',
    description: 'Mathematical script letters — not true handwriting',
    category: 'cursive',
    keywords: 'cursive script calligraphy',
  },
  {
    id: 'italic-serif',
    label: 'Italic Serif',
    description: 'Mathematical italic serif letters',
    category: 'italic',
    keywords: 'italic serif',
  },
  {
    id: 'bold-italic-serif',
    label: 'Bold Italic Serif',
    description: 'Mathematical bold italic serif letters',
    category: 'italic',
    keywords: 'bold italic serif',
  },
  {
    id: 'italic-sans',
    label: 'Italic Sans-Serif',
    description: 'Mathematical italic sans-serif letters',
    category: 'italic',
    keywords: 'italic sans',
  },
  {
    id: 'bold-italic-sans',
    label: 'Bold Italic Sans-Serif',
    description: 'Mathematical bold italic sans-serif letters',
    category: 'italic',
    keywords: 'bold italic sans',
  },
  {
    id: 'bold-serif',
    label: 'Bold Serif',
    description: 'Mathematical bold serif — not cursive',
    category: 'decorative',
    keywords: 'bold serif decorative',
  },
  {
    id: 'double-struck',
    label: 'Double-Struck',
    description: 'Blackboard-bold style letters and digits',
    category: 'decorative',
    keywords: 'double struck blackboard',
  },
  {
    id: 'fraktur',
    label: 'Fraktur',
    description: 'Fraktur / blackletter letters — not cursive',
    category: 'decorative',
    keywords: 'fraktur gothic decorative',
  },
  {
    id: 'bold-fraktur',
    label: 'Bold Fraktur',
    description: 'Bold Fraktur letters',
    category: 'decorative',
    keywords: 'bold fraktur gothic',
  },
  {
    id: 'monospace',
    label: 'Monospace',
    description: 'Mathematical monospace letters and digits',
    category: 'other',
    keywords: 'monospace mono typewriter',
  },
  {
    id: 'sans',
    label: 'Sans-Serif',
    description: 'Mathematical sans-serif letters and digits',
    category: 'other',
    keywords: 'sans sans-serif',
  },
  {
    id: 'bold-sans',
    label: 'Bold Sans-Serif',
    description: 'Mathematical bold sans-serif letters and digits',
    category: 'decorative',
    keywords: 'bold sans decorative',
  },
  {
    id: 'fullwidth',
    label: 'Fullwidth',
    description: 'Fullwidth Latin letters, digits, and punctuation',
    category: 'decorative',
    keywords: 'fullwidth wide decorative',
  },
  {
    id: 'circled',
    label: 'Circled Letters',
    description: 'Circled Latin letters and digits (where supported)',
    category: 'decorative',
    keywords: 'circled circle decorative',
  },
  {
    id: 'parenthesized',
    label: 'Parenthesized Letters',
    description: 'Parenthesized Latin small letters (where supported)',
    category: 'decorative',
    keywords: 'parenthesized parentheses decorative',
  },
  {
    id: 'small-caps',
    label: 'Small Capitals',
    description: 'Phonetic small-capital lookalikes (partial coverage)',
    category: 'decorative',
    keywords: 'small caps capitals decorative',
  },
  {
    id: 'superscript',
    label: 'Superscript',
    description: 'Superscript-style letters and digits (partial coverage)',
    category: 'decorative',
    keywords: 'superscript super decorative',
  },
  {
    id: 'underline',
    label: 'Underlined',
    description: 'Characters with combining underline (not a font)',
    category: 'other',
    keywords: 'underline underscored',
  },
  {
    id: 'strikethrough',
    label: 'Strikethrough',
    description: 'Characters with combining long stroke overlay',
    category: 'other',
    keywords: 'strikethrough strike crossed',
  },
] as const;

export const MAX_INPUT_CHARS = 5_000;

export const MODEL_NOTE =
  'Outputs are Unicode mathematical / decorative characters—not downloadable cursive fonts or CSS font-family. Coverage is incomplete for some styles; unsupported characters and emojis are preserved. Appearance depends on the device and app.';

export const SAMPLE_TEXT = 'Hello Omega Calculators';

export interface CursiveFontInput {
  text: string;
  search: string;
  filter: StyleCategory;
  favoriteIds: CursiveStyleId[];
}

export interface GeneratedStyleRow {
  id: CursiveStyleId;
  label: string;
  description: string;
  category: CursiveStyleMeta['category'];
  value: string;
}

export interface CursiveFontResult {
  rows: GeneratedStyleRow[];
  allRows: GeneratedStyleRow[];
  charCount: number;
  codePointCount: number;
  truncatedRejected: boolean;
  isSample: boolean;
  modelNote: string;
}

export type CursiveFontFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): CursiveFontInput {
  return {
    text: '',
    search: '',
    filter: 'all',
    favoriteIds: [],
  };
}

export function createBlankInput(): CursiveFontInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello Omega…', text: SAMPLE_TEXT },
  { id: 'ex2', label: 'Hello', text: 'Hello' },
  {
    id: 'ex3',
    label: 'Multiline',
    text: 'Cursive text\nfor bios\nand posts',
  },
] as const;
