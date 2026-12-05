/**
 * Pig Latin Translator — client-side English → Pig Latin (playful word game).
 */

export type VowelSuffix = 'way' | 'yay' | 'ay';

export interface PigLatinInput {
  text: string;
  vowelSuffix: VowelSuffix;
  preserveCapitalization: boolean;
  preservePunctuation: boolean;
  /** Translate hyphenated segments separately (default true). */
  splitHyphens: boolean;
  /** When false, output updates only after Translate. */
  liveTranslation: boolean;
}

export interface TextStatistics {
  wordCount: number;
  characterCount: number;
  characterCountNoSpaces: number;
  translatedWordCount: number;
  translatedCharacterCount: number;
}

export interface PigLatinResult {
  originalText: string;
  translatedText: string;
  stats: TextStatistics;
  truncatedRejected: boolean;
  modelNote: string;
}

export type PigLatinFieldErrors = Partial<Record<'text' | 'form', string>>;

export const MAX_INPUT_CHARS = 100_000;

export const MODEL_NOTE =
  'Pig Latin is a playful English word game with several accepted conventions. This tool uses a documented default (clusters + vowel suffix). It is not Latin and is not a formal language.';

export const EXAMPLE_SENTENCE =
  'Hello world, welcome to Pig Latin!';

export const EXAMPLE_PRESETS = [
  {
    id: 'hello',
    label: 'Hello…',
    text: EXAMPLE_SENTENCE,
  },
  {
    id: 'pig',
    label: 'Pig Latin',
    text: 'Pig Latin',
  },
  {
    id: 'string',
    label: 'String',
    text: 'string',
  },
  {
    id: 'apple',
    label: 'Apple',
    text: 'apple',
  },
] as const;

export function createEmptyInput(): PigLatinInput {
  return {
    text: '',
    vowelSuffix: 'way',
    preserveCapitalization: true,
    preservePunctuation: true,
    splitHyphens: true,
    liveTranslation: true,
  };
}

export function createBlankInput(): PigLatinInput {
  return createEmptyInput();
}
