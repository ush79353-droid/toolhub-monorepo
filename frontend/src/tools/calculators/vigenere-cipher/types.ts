/**
 * Vigenère Cipher Calculator — classical polyalphabetic encode/decode.
 */

export type CipherMode = 'encode' | 'decode';

export const MODEL_NOTE =
  'Classical Vigenère: Cᵢ=(Pᵢ+Kᵢ) mod 26 for encode, Pᵢ=(Cᵢ−Kᵢ+26) mod 26 for decode. The key advances only on A–Z letters; spaces, digits, and punctuation are preserved unchanged. Educational/historical only—not modern cryptography.';

export const DISCLAIMER =
  'Do not use this cipher to protect passwords, secrets, or personal data. It is breakable with known cryptanalysis when ciphertext is long enough.';

export const GUIDANCE_NOTE =
  'Enter a message and an alphabetic key, then choose Encode or Decode. Output updates as you type. Non-letter characters stay in place and do not consume key letters.';

export interface VigenereInput {
  text: string;
  key: string;
  mode: CipherMode;
}

export interface VigenereResult {
  output: string;
  mode: CipherMode;
  keyNormalized: string;
  lettersTransformed: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type VigFieldErrors = {
  text?: string;
  key?: string;
  form?: string;
};

export function createEmptyInput(): VigenereInput {
  return {
    text: '',
    key: '',
    mode: 'encode',
  };
}

export function createBlankInput(): VigenereInput {
  return createEmptyInput();
}

export function modeLabel(mode: CipherMode): string {
  return mode === 'encode' ? 'Encode' : 'Decode';
}
