/**
 * Classic T9 keypad maps (ITU E.161 style letter groups).
 */

export const KEYPAD_KEYS: readonly {
  digit: string;
  letters: string;
}[] = [
  { digit: '1', letters: '' },
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
];

export const DIGIT_TO_LETTERS: Readonly<Record<string, string>> = {
  '2': 'ABC',
  '3': 'DEF',
  '4': 'GHI',
  '5': 'JKL',
  '6': 'MNO',
  '7': 'PQRS',
  '8': 'TUV',
  '9': 'WXYZ',
};

export const LETTER_TO_DIGIT: Readonly<Record<string, string>> = (() => {
  const map: Record<string, string> = {};
  for (const [digit, letters] of Object.entries(DIGIT_TO_LETTERS)) {
    for (const ch of letters) {
      map[ch] = digit;
      map[ch.toLowerCase()] = digit;
    }
  }
  return map;
})();

/** Multi-tap: repeated presses of the same key select letter index. */
export function multiTapLetter(digit: string, presses: number): string | null {
  const letters = DIGIT_TO_LETTERS[digit];
  if (!letters || presses < 1) return null;
  const idx = (presses - 1) % letters.length;
  return letters[idx] ?? null;
}
