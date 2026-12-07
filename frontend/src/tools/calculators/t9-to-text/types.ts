/**
 * T9 to Text Converter — bidirectional T9 ↔ text types.
 */

export type ConversionMode = 't9-to-text' | 'text-to-t9';

export const MODEL_NOTE =
  'Predictive T9 matches digit sequences against a local English dictionary and may return several textonyms. Comma-separated groups use classic multi-tap (2=A, 22=B, 222=C). Text→T9 maps letters to keypad digits; spaces stay as word separators.';

export const DISCLAIMER =
  'Educational converter for classic phone keypad sequences. The dictionary is curated and finite—unknown sequences stay numeric. Not affiliated with Tegic/Nuance T9® trademarks.';

export const GUIDANCE_T9_TO_TEXT =
  'Write numbers as if you were using a T9 keyboard. Separate adjacent keypad letters belonging to the same key with commas to avoid ambiguity (multi-tap). Without commas, sequences use predictive dictionary matching.';

export const GUIDANCE_TEXT_TO_T9 =
  'Enter the text you want to convert into T9 numeric sequences. Letters map to keys 2–9; spaces separate words.';

export interface T9TokenResult {
  /** Raw token from the input (digits / multi-tap group). */
  raw: string;
  /** Interpretation used for this token. */
  kind: 'predictive' | 'multitap' | 'space' | 'unknown' | 'empty';
  /** Primary display value for this token. */
  value: string;
  /** Alternative dictionary matches (predictive only). */
  alternatives: readonly string[];
  /** True when no dictionary hit and value is the raw sequence. */
  unmatched: boolean;
}

export interface T9ToTextInput {
  mode: ConversionMode;
  /** Numeric / multi-tap sequence (T9→text mode). */
  t9Input: string;
  /** Free text (text→T9 mode). */
  textInput: string;
  /**
   * Selected alternative per predictive token index
   * (index into non-space tokens that have alternatives).
   */
  selectedAlternatives: Readonly<Record<string, string>>;
}

export interface T9ToTextResult {
  output: string;
  modeLabel: string;
  tokens: readonly T9TokenResult[];
  /** Flattened alternatives for the first ambiguous token (UI chips). */
  hasAmbiguity: boolean;
  unmatchedCount: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type T9FieldErrors = {
  form?: string;
};

export function createEmptyInput(): T9ToTextInput {
  return {
    mode: 't9-to-text',
    t9Input: '',
    textInput: '',
    selectedAlternatives: {},
  };
}

export function createBlankInput(): T9ToTextInput {
  return createEmptyInput();
}

export function modeLabel(mode: ConversionMode): string {
  return mode === 't9-to-text' ? 'T9 to text' : 'Text to T9';
}
