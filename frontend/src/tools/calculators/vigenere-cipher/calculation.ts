/**
 * Classical Vigenère cipher (pure — no React / HTTP / Mongo).
 *
 * Encode: Cᵢ = (Pᵢ + Kᵢ) mod 26
 * Decode: Pᵢ = (Cᵢ − Kᵢ + 26) mod 26
 * Key advances only for alphabetic plaintext/ciphertext letters.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  modeLabel,
  type CipherMode,
  type VigenereResult,
} from './types';

export function mod26(n: number): number {
  return ((n % 26) + 26) % 26;
}

export function isLatinLetter(ch: string): boolean {
  return /^[A-Za-z]$/.test(ch);
}

/** Extract A–Z key stream (uppercase). Empty if no letters. */
export function normalizeKey(key: string): string {
  let out = '';
  for (const ch of key) {
    if (isLatinLetter(ch)) out += ch.toUpperCase();
  }
  return out;
}

function letterIndex(ch: string): number {
  return ch.toUpperCase().charCodeAt(0) - 65;
}

function applyCase(letterUpper: string, original: string): string {
  return original === original.toLowerCase()
    ? letterUpper.toLowerCase()
    : letterUpper;
}

/**
 * Transform one letter with key shift.
 * encode: +k, decode: −k.
 */
export function transformLetter(
  ch: string,
  keyChar: string,
  mode: CipherMode
): string {
  const p = letterIndex(ch);
  const k = letterIndex(keyChar);
  const c =
    mode === 'encode' ? mod26(p + k) : mod26(p - k);
  const upper = String.fromCharCode(65 + c);
  return applyCase(upper, ch);
}

export function vigenereTransform(
  text: string,
  keyNormalized: string,
  mode: CipherMode
): { output: string; lettersTransformed: number } {
  if (!keyNormalized) {
    return { output: text, lettersTransformed: 0 };
  }

  let keyIndex = 0;
  let lettersTransformed = 0;
  let output = '';

  for (const ch of text) {
    if (!isLatinLetter(ch)) {
      output += ch;
      continue;
    }
    const keyChar = keyNormalized[keyIndex % keyNormalized.length]!;
    keyIndex += 1;
    output += transformLetter(ch, keyChar, mode);
    lettersTransformed += 1;
  }

  return { output, lettersTransformed };
}

export function generateVigenereResult(
  text: string,
  keyNormalized: string,
  mode: CipherMode
): VigenereResult {
  const { output, lettersTransformed } = vigenereTransform(
    text,
    keyNormalized,
    mode
  );
  const label = modeLabel(mode);
  return {
    output,
    mode,
    keyNormalized,
    lettersTransformed,
    summaryText: [
      'Vigenère Cipher Calculator',
      `Mode: ${label}`,
      `Key: ${keyNormalized}`,
      '',
      output,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: VigenereResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Full 26×26 Vigenère square (row R, col C → encrypt(R,C)). */
export function buildVigenereSquare(): readonly (readonly string[])[] {
  const rows: string[][] = [];
  for (let r = 0; r < 26; r += 1) {
    const row: string[] = [];
    for (let c = 0; c < 26; c += 1) {
      row.push(String.fromCharCode(65 + mod26(r + c)));
    }
    rows.push(row);
  }
  return rows;
}
