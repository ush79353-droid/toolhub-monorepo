/**
 * Gothic Font Generator — types and defaults.
 * Transforms original Latin letters to Mathematical Fraktur Unicode.
 */

export type GothicStyle = 'gothic' | 'old-english' | 'fraktur';

export const STYLE_OPTIONS: readonly {
  value: GothicStyle;
  label: string;
}[] = [
  { value: 'gothic', label: 'Gothic / Fraktur' },
  { value: 'old-english', label: 'Old English–inspired' },
  { value: 'fraktur', label: 'Mathematical Fraktur' },
];

export interface GothicFontInput {
  text: string;
  bold: boolean;
  style: GothicStyle;
}

export interface GothicFontResult {
  style: GothicStyle;
  styleLabel: string;
  bold: boolean;
  output: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type GfFieldErrors = {
  form?: string;
};

export const GUIDANCE_NOTE =
  'Type or paste text. Letters map to Mathematical Fraktur Unicode; spaces, numbers, punctuation, and emoji stay unchanged. Enable Bold for bold Fraktur.';

export const MODEL_NOTE =
  'These are Unicode character substitutions (not downloadable font files). Rendering varies by device, browser, and app.';

export const DISCLAIMER =
  'Decorative Fraktur text can reduce readability and accessibility. Prefer plain text for important information and search-critical content.';

export function createEmptyInput(): GothicFontInput {
  return {
    text: '',
    bold: false,
    style: 'gothic',
  };
}

export function createBlankInput(): GothicFontInput {
  return createEmptyInput();
}

export function styleLabel(style: GothicStyle, bold: boolean): string {
  const base =
    STYLE_OPTIONS.find((o) => o.value === style)?.label ?? style;
  return bold ? `${base} (Bold)` : base;
}
