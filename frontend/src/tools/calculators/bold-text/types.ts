/**
 * Bold Text Generator — Unicode mathematical/decorative letter styles (not CSS bold).
 */

export type StyleCategory = 'all' | 'bold' | 'italic' | 'decorative' | 'other';

export type BoldTextStyleId =
  | 'bold-serif'
  | 'bold-sans'
  | 'italic-serif'
  | 'bold-italic-serif'
  | 'italic-sans'
  | 'bold-italic-sans'
  | 'script'
  | 'bold-script'
  | 'fraktur'
  | 'bold-fraktur'
  | 'double-struck'
  | 'monospace'
  | 'circled'
  | 'squared'
  | 'circled-negative';

export interface BoldTextStyleMeta {
  id: BoldTextStyleId;
  label: string;
  description: string;
  category: Exclude<StyleCategory, 'all'>;
  keywords: string;
}

export const STYLE_META: readonly BoldTextStyleMeta[] = [
  {
    id: 'bold-serif',
    label: 'Bold Serif',
    description: 'Mathematical bold serif letters and digits',
    category: 'bold',
    keywords: 'bold serif math',
  },
  {
    id: 'bold-sans',
    label: 'Bold Sans-Serif',
    description: 'Mathematical bold sans-serif letters and digits',
    category: 'bold',
    keywords: 'bold sans sans-serif',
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
    category: 'bold',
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
    category: 'bold',
    keywords: 'bold italic sans',
  },
  {
    id: 'script',
    label: 'Script',
    description: 'Script / calligraphic letters',
    category: 'decorative',
    keywords: 'script calligraphy cursive',
  },
  {
    id: 'bold-script',
    label: 'Bold Script',
    description: 'Bold script letters',
    category: 'decorative',
    keywords: 'bold script',
  },
  {
    id: 'fraktur',
    label: 'Fraktur',
    description: 'Fraktur (blackletter) letters',
    category: 'decorative',
    keywords: 'fraktur gothic blackletter',
  },
  {
    id: 'bold-fraktur',
    label: 'Bold Fraktur',
    description: 'Bold Fraktur letters',
    category: 'decorative',
    keywords: 'bold fraktur gothic',
  },
  {
    id: 'double-struck',
    label: 'Double-Struck',
    description: 'Double-struck (blackboard bold) letters and digits',
    category: 'decorative',
    keywords: 'double struck blackboard',
  },
  {
    id: 'monospace',
    label: 'Monospace',
    description: 'Mathematical monospace letters and digits',
    category: 'other',
    keywords: 'monospace mono typewriter',
  },
  {
    id: 'circled',
    label: 'Circled Letters',
    description: 'Circled Latin letters and digits',
    category: 'decorative',
    keywords: 'circled circle',
  },
  {
    id: 'squared',
    label: 'Squared Letters',
    description: 'Squared Latin capitals (where supported)',
    category: 'decorative',
    keywords: 'squared square box',
  },
  {
    id: 'circled-negative',
    label: 'Circled Negative',
    description: 'Negative circled Latin capitals (where supported)',
    category: 'decorative',
    keywords: 'circled negative inverse',
  },
] as const;

export const MAX_INPUT_CHARS = 10_000;

export const MODEL_NOTE =
  'Outputs are Unicode Mathematical Alphanumeric / enclosed alphanumeric characters—not HTML <strong> or CSS font-weight. Unsupported characters and emojis are preserved. Rendering and screen-reader behavior vary by app and device.';

export interface BoldTextInput {
  text: string;
  search: string;
  filter: StyleCategory;
  favoritesOnly: boolean;
  favoriteIds: BoldTextStyleId[];
}

export interface GeneratedStyleRow {
  id: BoldTextStyleId;
  label: string;
  description: string;
  category: Exclude<StyleCategory, 'all'>;
  value: string;
}

export interface BoldTextResult {
  rows: GeneratedStyleRow[];
  charCount: number;
  codePointCount: number;
  truncatedRejected: boolean;
  modelNote: string;
}

export type BoldTextFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): BoldTextInput {
  return {
    text: '',
    search: '',
    filter: 'all',
    favoritesOnly: false,
    favoriteIds: [],
  };
}

export function createBlankInput(): BoldTextInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello World 123', text: 'Hello World 123' },
  { id: 'ex2', label: 'Omega Calculators', text: 'Omega Calculators' },
  {
    id: 'ex3',
    label: 'Multiline sample',
    text: 'Bold text\nfor bios\nand posts',
  },
] as const;
