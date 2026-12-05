/**
 * NATO Phonetic Alphabet Translator — independent spelling tool (not NATO-affiliated).
 */

export type TranslationDirection = 'text-to-nato' | 'nato-to-text';
export type DigitStyle = 'aviation' | 'ordinary';
export type WordSeparator = 'slash' | 'newline' | 'double-space';
export type PunctuationMode = 'preserve' | 'ignore' | 'warn';
export type UnknownTokenMode = 'strict' | 'lenient';
export type OutputCase = 'title' | 'upper' | 'lower';

export const MAX_INPUT_CHARS = 10_000;

export const MODEL_NOTE =
  'Uses the ICAO/NATO spelling alphabet with official Alfa and Juliett output. Digit modes offer common aviation transcriptions or ordinary English names—organizations may use slightly different spoken forms. Independent Omega Calculators tool; not affiliated with NATO.';

export interface NatoPhoneticInput {
  text: string;
  direction: TranslationDirection;
  digitStyle: DigitStyle;
  wordSeparator: WordSeparator;
  punctuationMode: PunctuationMode;
  unknownTokenMode: UnknownTokenMode;
  outputCase: OutputCase;
  advancedOpen: boolean;
  chartSearch: string;
}

export interface NatoPhoneticStats {
  inputCharacters: number;
  lettersConverted: number;
  digitsConverted: number;
  originalWordCount: number;
  natoCodeWords: number;
  unsupportedCharacters: number;
  recognizedTokens: number;
  unknownTokenCount: number;
  outputCharacters: number;
}

export interface NatoPhoneticResult {
  output: string;
  success: boolean;
  recognizedTokens: number;
  unknownTokens: string[];
  warnings: string[];
  stats: NatoPhoneticStats;
  modelNote: string;
}

export type NatoPhoneticFieldErrors = {
  form?: string;
  text?: string;
};

export function createEmptyInput(): NatoPhoneticInput {
  return {
    text: 'HELLO WORLD',
    direction: 'text-to-nato',
    digitStyle: 'aviation',
    wordSeparator: 'slash',
    punctuationMode: 'preserve',
    unknownTokenMode: 'strict',
    outputCase: 'title',
    advancedOpen: false,
    chartSearch: '',
  };
}

export function createBlankInput(): NatoPhoneticInput {
  return {
    ...createEmptyInput(),
    text: '',
  };
}

export const EXAMPLE_PRESETS = [
  { id: 'ex1', label: 'HELLO', text: 'HELLO', direction: 'text-to-nato' as const },
  { id: 'ex2', label: 'SOS', text: 'SOS', direction: 'text-to-nato' as const },
  {
    id: 'ex3',
    label: 'Decode CAT',
    text: 'Charlie Alfa Tango',
    direction: 'nato-to-text' as const,
  },
] as const;
