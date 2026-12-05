/**
 * Underline Text Generator — Unicode combining-mark underlines (not CSS).
 */

export type UnderlineStyle =
  | 'continuous'
  | 'separated'
  | 'double'
  | 'wavy'
  | 'dotted';

export type TextCaseMode = 'original' | 'upper' | 'lower' | 'title';

export const UNDERLINE_MARKS = {
  lowLine: '\u0332',
  doubleLowLine: '\u0333',
  tildeBelow: '\u0330',
  dotBelow: '\u0323',
} as const;

/** Marks this generator adds — stripped before re-applying. */
export const GENERATOR_UNDERLINE_MARKS = new Set<string>([
  UNDERLINE_MARKS.lowLine,
  UNDERLINE_MARKS.doubleLowLine,
  UNDERLINE_MARKS.tildeBelow,
  UNDERLINE_MARKS.dotBelow,
]);

export interface UnderlineStyleMeta {
  id: UnderlineStyle;
  label: string;
  description: string;
  mark: string;
  /** Underline ordinary spaces (U+0020). */
  underlineSpaces: boolean;
}

export const STYLE_META: readonly UnderlineStyleMeta[] = [
  {
    id: 'continuous',
    label: 'Continuous Underline',
    description:
      'Combining low line on letters and spaces for a nearer continuous line (font-dependent).',
    mark: UNDERLINE_MARKS.lowLine,
    underlineSpaces: true,
  },
  {
    id: 'separated',
    label: 'Separated Underline',
    description:
      'Combining low line on visible characters; ordinary spaces stay unmarked so words separate.',
    mark: UNDERLINE_MARKS.lowLine,
    underlineSpaces: false,
  },
  {
    id: 'double',
    label: 'Double Underline',
    description: 'Combining double low line (U+0333) under each eligible character.',
    mark: UNDERLINE_MARKS.doubleLowLine,
    underlineSpaces: false,
  },
  {
    id: 'wavy',
    label: 'Wavy Underline',
    description: 'Combining tilde below (U+0330) for a wavy underline look.',
    mark: UNDERLINE_MARKS.tildeBelow,
    underlineSpaces: false,
  },
  {
    id: 'dotted',
    label: 'Dotted Underline',
    description: 'Combining dot below (U+0323) for a dotted underline look.',
    mark: UNDERLINE_MARKS.dotBelow,
    underlineSpaces: false,
  },
] as const;

export const MAX_INPUT_CHARS = 8_000;

export const MODEL_NOTE =
  'Outputs are Unicode combining marks under graphemes—not CSS text-decoration. Continuity and spacing depend on the font and app. Prefer native underline in Word, Docs, and accessible web content. Compatibility is not universal.';

export interface UnderlineTextInput {
  text: string;
  caseMode: TextCaseMode;
  /** When true, double/wavy/dotted also underline spaces. Continuous always does. */
  underlineSpacesOverride: boolean;
  advancedOpen: boolean;
}

export interface UnderlineVariant {
  id: UnderlineStyle;
  label: string;
  description: string;
  output: string;
}

export interface UnderlineTextResult {
  originalText: string;
  displaySource: string;
  variants: UnderlineVariant[];
  characterCount: number;
  graphemeCount: number;
  wordCount: number;
  truncatedRejected: boolean;
  modelNote: string;
}

export type UnderlineFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): UnderlineTextInput {
  return {
    text: '',
    caseMode: 'original',
    underlineSpacesOverride: false,
    advancedOpen: false,
  };
}

export function createBlankInput(): UnderlineTextInput {
  return createEmptyInput();
}

export const EXAMPLE_TEXT = 'Hello Omega Calculators!';

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'Hello Omega…', text: EXAMPLE_TEXT },
  { id: 'ex2', label: 'hello world', text: 'hello world' },
  {
    id: 'ex3',
    label: 'Multiline',
    text: 'Line one\nLine two',
  },
] as const;
