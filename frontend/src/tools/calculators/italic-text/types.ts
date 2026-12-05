/**
 * Italic Text Generator — Unicode mathematical italic/script styles (not CSS italic).
 */

export type ItalicStyleId =
  | 'serif-italic'
  | 'serif-bold-italic'
  | 'sans-serif-italic'
  | 'sans-serif-bold-italic'
  | 'script'
  | 'bold-script';

export interface ItalicStyleMeta {
  id: ItalicStyleId;
  label: string;
  description: string;
  keywords: string;
}

export const STYLE_META: readonly ItalicStyleMeta[] = [
  {
    id: 'serif-italic',
    label: 'Mathematical Italic Serif',
    description: 'Unicode mathematical italic serif letters',
    keywords: 'italic serif math',
  },
  {
    id: 'serif-bold-italic',
    label: 'Mathematical Bold Italic Serif',
    description: 'Unicode mathematical bold italic serif letters',
    keywords: 'bold italic serif',
  },
  {
    id: 'sans-serif-italic',
    label: 'Mathematical Sans-Serif Italic',
    description: 'Unicode mathematical sans-serif italic letters',
    keywords: 'italic sans sans-serif',
  },
  {
    id: 'sans-serif-bold-italic',
    label: 'Mathematical Sans-Serif Bold Italic',
    description: 'Unicode mathematical sans-serif bold italic letters',
    keywords: 'bold italic sans',
  },
  {
    id: 'script',
    label: 'Mathematical Script',
    description: 'Unicode mathematical script / calligraphic letters',
    keywords: 'script calligraphy cursive',
  },
  {
    id: 'bold-script',
    label: 'Mathematical Bold Script',
    description: 'Unicode mathematical bold script letters',
    keywords: 'bold script cursive',
  },
] as const;

export const MAX_INPUT_CHARS = 10_000;

export const MODEL_NOTE =
  'Outputs are Unicode Mathematical Alphanumeric characters—not HTML <i>/<em> or CSS font-style: italic. Unsupported characters and emojis are preserved. Rendering and screen-reader behavior vary by app and device; not universally compatible.';

export interface ItalicTextInput {
  text: string;
  search: string;
  favoritesOnly: boolean;
  favoriteIds: ItalicStyleId[];
  showDetails: boolean;
}

export interface GeneratedStyleRow {
  id: ItalicStyleId;
  label: string;
  description: string;
  value: string;
}

export interface ItalicTextResult {
  rows: GeneratedStyleRow[];
  charCount: number;
  codePointCount: number;
  truncatedRejected: boolean;
  modelNote: string;
}

export type ItalicTextFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): ItalicTextInput {
  return {
    text: '',
    search: '',
    favoritesOnly: false,
    favoriteIds: [],
    showDetails: true,
  };
}

export function createBlankInput(): ItalicTextInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello World', text: 'Hello World' },
  { id: 'ex2', label: 'Omega Calculators', text: 'Omega Calculators' },
  {
    id: 'ex3',
    label: 'Multiline sample',
    text: 'Italic text\nfor bios\nand notes',
  },
] as const;
