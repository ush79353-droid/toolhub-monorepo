/**
 * Caesar Cipher Shifter — E(x)=(x+k) mod N / D(x)=(x−k) mod N.
 * Educational classical cipher — not secure cryptography.
 */

export type CipherMode = 'encode' | 'decode';

export type AlphabetId = 'latin-preserve' | 'latin-lower' | 'latin-upper';

export const LATIN_LOWER = 'abcdefghijklmnopqrstuvwxyz';
export const LATIN_UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const ALPHABET_OPTIONS: readonly {
  id: AlphabetId;
  label: string;
  /** Characters that participate in shifting (lookup key). */
  letters: string;
  /** Preserve original letter case when shifting. */
  preserveCase: boolean;
}[] = [
  {
    id: 'latin-preserve',
    label: 'Latin (a, b, c, …) — preserve case',
    letters: LATIN_LOWER,
    preserveCase: true,
  },
  {
    id: 'latin-lower',
    label: 'Latin lowercase only (a–z)',
    letters: LATIN_LOWER,
    preserveCase: false,
  },
  {
    id: 'latin-upper',
    label: 'Latin uppercase only (A–Z)',
    letters: LATIN_UPPER,
    preserveCase: false,
  },
];

export const MODEL_NOTE =
  'E(x)=(x+k) mod N for encode; D(x)=(x−k) mod N for decode. Shift is normalized with ((k % N)+N)% N. Non-alphabet characters (spaces, punctuation, digits, newlines) are left unchanged. Educational only—not secure encryption.';

export const DISCLAIMER =
  'Classical substitution demo with a tiny key space. Do not use for protecting sensitive information.';

export const GUIDANCE_NOTE =
  'Enter a message, choose an alphabet, set the shift (order) value, then Encode or Decode. Default shift is 7.';

export interface CaesarCipherInput {
  message: string;
  alphabetId: AlphabetId;
  shift: string;
  mode: CipherMode;
}

export interface CaesarCipherResult {
  output: string;
  mode: CipherMode;
  alphabetId: AlphabetId;
  alphabetLabel: string;
  alphabetLength: number;
  shiftRaw: number;
  normalizedShift: number;
  characterCount: number;
  lettersShifted: number;
  modelNote: string;
  disclaimer: string;
}

export type CaesarCipherFieldErrors = {
  form?: string;
  message?: string;
  shift?: string;
  alphabetId?: string;
};

export function createEmptyInput(): CaesarCipherInput {
  return {
    message: 'HELLO',
    alphabetId: 'latin-preserve',
    shift: '7',
    mode: 'encode',
  };
}

export function createBlankInput(): CaesarCipherInput {
  return {
    message: '',
    alphabetId: 'latin-preserve',
    shift: '7',
    mode: 'encode',
  };
}

export function getAlphabet(id: AlphabetId) {
  const found = ALPHABET_OPTIONS.find((a) => a.id === id);
  if (!found) throw new Error(`Unknown alphabet: ${id}`);
  return found;
}
