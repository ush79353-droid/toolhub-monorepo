/**
 * Glitch Text Generator — Unicode combining-mark / Zalgo-style distortion.
 * Not a font file or CSS-only effect.
 */

export type GlitchStyle =
  | 'classic'
  | 'zalgo'
  | 'light'
  | 'heavy'
  | 'underline'
  | 'overline'
  | 'strikethrough'
  | 'custom';

export const GLITCH_STYLE_LABELS: Record<GlitchStyle, string> = {
  classic: 'Classic Glitch',
  zalgo: 'Zalgo Text',
  light: 'Light Distortion',
  heavy: 'Heavy Distortion',
  underline: 'Underline Glitch',
  overline: 'Overline Glitch',
  strikethrough: 'Strikethrough Glitch',
  custom: 'Custom',
};

export const MAX_INPUT_GRAPHEMES = 5_000;
export const MAX_OUTPUT_CODEPOINTS = 50_000;
export const MAX_MARKS_PER_GRAPHEME = 16;

export const MODEL_NOTE =
  'Output is Unicode text with combining marks (Zalgo-style), not a downloadable font or CSS filter. Rendering varies by device; some apps strip marks. Extreme distortion can hurt readability and accessibility.';

export interface GlitchTextInput {
  text: string;
  style: GlitchStyle;
  intensity: number; // 0–100
  above: boolean;
  middle: boolean;
  below: boolean;
  preserveSpaces: boolean;
  decoratePunctuation: boolean;
  preserveLineBreaks: boolean;
  seed: number;
}

export interface GlitchTextResult {
  output: string;
  inputGraphemes: number;
  outputCodePoints: number;
  marksAdded: number;
  truncatedByOutputLimit: boolean;
  style: GlitchStyle;
  intensity: number;
  directions: { above: boolean; middle: boolean; below: boolean };
  modelNote: string;
}

export type GlitchTextFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): GlitchTextInput {
  return {
    text: 'Hello World',
    style: 'classic',
    intensity: 45,
    above: true,
    middle: true,
    below: true,
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 1,
  };
}

export function createBlankInput(): GlitchTextInput {
  return {
    ...createEmptyInput(),
    text: '',
  };
}

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello World', text: 'Hello World' },
  { id: 'ex2', label: 'Omega', text: 'Omega Calculators' },
  {
    id: 'ex3',
    label: 'Multiline',
    text: 'Glitch\ntext\ngenerator',
  },
] as const;
