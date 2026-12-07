/**
 * Wingdings Translator — verified Wingdings 1 ↔ Unicode mapping.
 */

export type TranslationMode = 'text-to-wingdings' | 'wingdings-to-text';

export const MODEL_NOTE =
  'Uses the Alan Wood / Unicode 7.0 Wingdings→Unicode repertoire for Wingdings 1 only. Output is Unicode code points that correspond to those glyphs—not the proprietary Wingdings typeface itself, and not Wingdings 2/3 or Webdings.';

export const DISCLAIMER =
  'Wingdings is a legacy symbol font, not a language. Glyph appearance depends on fonts installed on the viewer’s device. This tool does not redistribute Microsoft Wingdings.';

export const GUIDANCE_NOTE =
  'Type Latin text to convert each supported character to its Unicode Wingdings equivalent, or paste those Unicode symbols to recover the original Latin bytes. Unsupported characters are marked and left unchanged.';

export const FONT_FALLBACK_NOTE =
  'Results use Unicode dingbat/symbol code points (Symbola, Segoe UI Symbol, Noto Sans Symbols, etc.). Specifying font-family: Wingdings is unreliable on the web and is not required for these Unicode equivalents.';

export interface WingdingsInput {
  text: string;
  mode: TranslationMode;
}

export interface WingdingsCharResult {
  source: string;
  output: string;
  supported: boolean;
}

export interface WingdingsResult {
  output: string;
  mode: TranslationMode;
  modeLabel: string;
  chars: readonly WingdingsCharResult[];
  unsupportedCount: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type WdFieldErrors = {
  form?: string;
};

export function createEmptyInput(): WingdingsInput {
  return {
    text: '',
    mode: 'text-to-wingdings',
  };
}

export function createBlankInput(): WingdingsInput {
  return createEmptyInput();
}

export function modeLabel(mode: TranslationMode): string {
  return mode === 'text-to-wingdings'
    ? 'Text to Wingdings'
    : 'Wingdings to Text';
}
