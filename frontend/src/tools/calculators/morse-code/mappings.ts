/**
 * International Morse Code mappings (ITU / common Latin alphabet set).
 */

export const MORSE_LETTER_MAP: Readonly<Record<string, string>> = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
};

export const MORSE_NUMBER_MAP: Readonly<Record<string, string>> = {
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
};

/** Supported punctuation (common International Morse set). */
export const MORSE_PUNCTUATION_MAP: Readonly<Record<string, string>> = {
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  "'": '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  _: '..--.-',
  '"': '.-..-.',
  $: '...-..-',
  '@': '.--.-.',
};

export const MORSE_CHAR_MAP: Readonly<Record<string, string>> = {
  ...MORSE_LETTER_MAP,
  ...MORSE_NUMBER_MAP,
  ...MORSE_PUNCTUATION_MAP,
};

/** Reverse map: Morse sequence → character. Built once; collisions prefer first insert. */
export const MORSE_REVERSE_MAP: Readonly<Record<string, string>> = (() => {
  const reverse: Record<string, string> = {};
  for (const [ch, code] of Object.entries(MORSE_CHAR_MAP)) {
    if (!(code in reverse)) reverse[code] = ch;
  }
  return reverse;
})();

export const WORD_SEPARATOR = '/';
