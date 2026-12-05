import {
  DISCLAIMER,
  MODEL_NOTE,
  getAlphabet,
  type AlphabetId,
  type CaesarCipherInput,
  type CaesarCipherResult,
  type CipherMode,
} from './types';

/** Normalized non-negative modulo. */
export function mod(n: number, m: number): number {
  if (m <= 0) throw new Error('Invalid modulus');
  return ((n % m) + m) % m;
}

export function normalizeShift(k: number, n: number): number {
  return mod(k, n);
}

/**
 * Effective encode shift for the selected mode.
 * Decode uses forward shift of (−k mod N).
 */
export function effectiveShift(
  k: number,
  n: number,
  mode: CipherMode
): number {
  const normalized = normalizeShift(k, n);
  return mode === 'encode' ? normalized : normalizeShift(-k, n);
}

function indexInAlphabet(
  ch: string,
  letters: string,
  preserveCase: boolean
): number {
  if (preserveCase) {
    return letters.indexOf(ch.toLowerCase());
  }
  return letters.indexOf(ch);
}

function applyCase(shifted: string, original: string, preserveCase: boolean): string {
  if (!preserveCase) return shifted;
  if (original === original.toUpperCase() && original !== original.toLowerCase()) {
    return shifted.toUpperCase();
  }
  if (original === original.toLowerCase() && original !== original.toUpperCase()) {
    return shifted.toLowerCase();
  }
  // Mixed / non-cased (e.g. already lower letter) — keep shifted as alphabet form
  return original === original.toUpperCase()
    ? shifted.toUpperCase()
    : shifted.toLowerCase();
}

export function shiftCharacter(
  ch: string,
  shift: number,
  letters: string,
  preserveCase: boolean
): { out: string; shifted: boolean } {
  const n = letters.length;
  const idx = indexInAlphabet(ch, letters, preserveCase);
  if (idx < 0) {
    return { out: ch, shifted: false };
  }
  const next = letters[mod(idx + shift, n)]!;
  return { out: applyCase(next, ch, preserveCase), shifted: true };
}

export function caesarTransform(
  message: string,
  alphabetId: AlphabetId,
  shiftRaw: number,
  mode: CipherMode
): { output: string; lettersShifted: number; normalizedShift: number; n: number } {
  const alphabet = getAlphabet(alphabetId);
  const n = alphabet.letters.length;
  const normalizedShift = normalizeShift(shiftRaw, n);
  const shift = effectiveShift(shiftRaw, n, mode);
  let lettersShifted = 0;
  let output = '';
  for (const ch of message) {
    const { out, shifted } = shiftCharacter(
      ch,
      shift,
      alphabet.letters,
      alphabet.preserveCase
    );
    if (shifted) lettersShifted += 1;
    output += out;
  }
  return { output, lettersShifted, normalizedShift, n };
}

export function calculateCaesarCipher(
  input: CaesarCipherInput
): CaesarCipherResult {
  const shiftRaw = Number(String(input.shift).trim());
  if (!Number.isFinite(shiftRaw) || !Number.isInteger(shiftRaw)) {
    throw new Error('Shift must be an integer');
  }
  const alphabet = getAlphabet(input.alphabetId);
  const { output, lettersShifted, normalizedShift, n } = caesarTransform(
    input.message,
    input.alphabetId,
    shiftRaw,
    input.mode
  );
  return {
    output,
    mode: input.mode,
    alphabetId: input.alphabetId,
    alphabetLabel: alphabet.label,
    alphabetLength: n,
    shiftRaw,
    normalizedShift,
    characterCount: [...input.message].length,
    lettersShifted,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CaesarCipherResult,
  pageUrl: string
): string {
  return [
    'Caesar Cipher Shifter',
    `Mode: ${result.mode}`,
    `Alphabet: ${result.alphabetLabel}`,
    `Shift: ${result.shiftRaw} (normalized ${result.normalizedShift} of ${result.alphabetLength})`,
    'Result:',
    result.output,
    pageUrl,
  ].join('\n');
}
