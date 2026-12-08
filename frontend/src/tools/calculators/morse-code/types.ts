/**
 * Morse Code Translator — English ↔ International Morse.
 */

export type TranslationMode = 'english-to-morse' | 'morse-to-english';

export type PlaybackSpeed = 'slow' | 'normal' | 'fast';

export const PLAYBACK_UNIT_MS: Readonly<Record<PlaybackSpeed, number>> = {
  slow: 200,
  normal: 100,
  fast: 60,
};

export const MODEL_NOTE =
  'Uses International Morse Code. Letters are spaced with a single space; words use “/”. Audio uses 1-unit dots, 3-unit dashes, 1-unit element gaps, 3-unit letter gaps, and 7-unit word gaps.';

export const DISCLAIMER =
  'Educational translator. Unsupported characters are rejected rather than guessed. Audio requires a browser with Web Audio API support.';

export const GUIDANCE_NOTE =
  'Choose a direction, type your message or Morse sequence, and the translation updates live. Play audio when a valid Morse sequence is available.';

export const EMPTY_RESULT_MESSAGE =
  'Enter a message to translate. Morse mode expects dots, dashes, spaces between letters, and / between words.';

export interface MorseCodeInput {
  mode: TranslationMode;
  text: string;
  playbackSpeed: PlaybackSpeed;
}

export interface MorseCodeResult {
  mode: TranslationMode;
  input: string;
  output: string;
  /** Morse sequence used for audio (always Morse). */
  morseForAudio: string;
  characterCount: number;
  wordCount: number;
  summaryText: string;
  explanation: string;
}

export interface MorseCodeFieldErrors {
  form?: string;
  text?: string;
}

export function createDefaultInput(): MorseCodeInput {
  return {
    mode: 'english-to-morse',
    text: 'HELLO WORLD',
    playbackSpeed: 'normal',
  };
}

export function createEmptyInput(): MorseCodeInput {
  return createDefaultInput();
}

export function createBlankInput(
  mode: TranslationMode = 'english-to-morse',
): MorseCodeInput {
  return {
    mode,
    text: '',
    playbackSpeed: 'normal',
  };
}
