/**
 * Password entropy — pure engine (no React / HTTP / Mongo).
 */

import {
  DEFAULT_SYMBOLS,
  DIGITS,
  DISCLAIMER,
  LOWERCASE,
  MODEL_NOTE,
  STRENGTH_THRESHOLDS,
  UPPERCASE,
  type PasswordEntropyInput,
  type PasswordEntropyResult,
  type StrengthTier,
} from './types';

export function countUniqueCharacters(chars: string): number {
  return new Set([...chars]).size;
}

/** Union of enabled categories + custom glyphs (unique code points via Set). */
export function getCharacterPool(input: {
  lowercase: boolean;
  uppercase: boolean;
  digits: boolean;
  symbols: boolean;
  customEnabled: boolean;
  customChars: string;
}): { pool: string; size: number; customUnique: number } {
  const set = new Set<string>();
  if (input.lowercase) for (const c of LOWERCASE) set.add(c);
  if (input.uppercase) for (const c of UPPERCASE) set.add(c);
  if (input.digits) for (const c of DIGITS) set.add(c);
  if (input.symbols) for (const c of DEFAULT_SYMBOLS) set.add(c);

  let customUnique = 0;
  if (input.customEnabled && input.customChars.length > 0) {
    const before = set.size;
    for (const c of input.customChars) {
      // Skip whitespace — not part of symbol/custom pool per brief
      if (/\s/.test(c)) continue;
      set.add(c);
    }
    customUnique = set.size - before;
  }

  return {
    pool: [...set].join(''),
    size: set.size,
    customUnique,
  };
}

export function calculatePasswordEntropy(
  length: number,
  poolSize: number
): number {
  if (length <= 0 || poolSize <= 1) {
    // poolSize 1 → log2(1)=0; poolSize 0 invalid (caller rejects)
    if (poolSize <= 0) return NaN;
    return length * Math.log2(poolSize);
  }
  return length * Math.log2(poolSize);
}

export function calculatePasswordCombinationsLog10(
  length: number,
  poolSize: number
): number {
  if (length <= 0 || poolSize <= 0) return NaN;
  return length * Math.log10(poolSize);
}

/** Readable N^L without Number overflow — BigInt for modest sizes, sci-notation otherwise. */
export function formatCombinations(
  length: number,
  poolSize: number
): string {
  if (length <= 0 || poolSize <= 0) return '—';
  const log10 = calculatePasswordCombinationsLog10(length, poolSize);
  // BigInt loop is fine while log10 is modest
  if (log10 < 15.5 && Number.isFinite(log10)) {
    let result = 1n;
    const base = BigInt(poolSize);
    for (let i = 0; i < length; i++) {
      result *= base;
    }
    return result.toLocaleString('en-US');
  }
  const exp = Math.floor(log10);
  const mantissa = 10 ** (log10 - exp);
  return `${mantissa.toFixed(2)} × 10^${exp}`;
}

export function estimatePasswordStrength(entropyBits: number): {
  tier: StrengthTier;
  label: string;
} {
  for (const row of STRENGTH_THRESHOLDS) {
    if (entropyBits >= row.minBits) {
      return { tier: row.tier, label: row.label };
    }
  }
  return { tier: 'very-weak', label: 'Very weak' };
}

function trimNum(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toFixed(digits)));
}

export function convertPasswordEntropy(
  input: PasswordEntropyInput,
  length: number
): PasswordEntropyResult {
  const { size, customUnique } = getCharacterPool(input);
  const entropyBits = calculatePasswordEntropy(length, size);
  const strength = estimatePasswordStrength(entropyBits);
  const combinationsDisplay = formatCombinations(length, size);
  const combinationsLog10 = calculatePasswordCombinationsLog10(length, size);

  const enabledCategories: string[] = [];
  if (input.lowercase) enabledCategories.push('lowercase');
  if (input.uppercase) enabledCategories.push('uppercase');
  if (input.digits) enabledCategories.push('digits');
  if (input.symbols) enabledCategories.push('symbols');
  if (input.customEnabled && customUnique > 0) {
    enabledCategories.push(`custom(+${customUnique})`);
  }

  const formula = 'H = L × log₂(N)';
  const substitution = `H = ${length} × log₂(${size}) ≈ ${trimNum(entropyBits)} bits`;

  const summaryText = [
    'Password Entropy Calculator',
    `Length: ${length}`,
    `Categories: ${enabledCategories.join(', ') || 'none'}`,
    `Pool N: ${size}`,
    `Custom unique (added): ${customUnique}`,
    `Entropy: ${trimNum(entropyBits)} bits`,
    `Combinations: ${combinationsDisplay}`,
    `Strength: ${strength.label}`,
  ].join('\n');

  // Privacy: never include custom character glyphs in share payload
  const shareText = [
    'Password Entropy Calculator',
    `Length: ${length}`,
    `Categories: ${enabledCategories.join(', ') || 'none'}`,
    `Pool size: ${size}`,
    `Custom unique chars added: ${customUnique}`,
    `Entropy: ${trimNum(entropyBits)} bits`,
    `Combinations: ${combinationsDisplay}`,
    `Strength: ${strength.label}`,
  ].join('\n');

  return {
    poolSize: size,
    length,
    entropyBits,
    combinationsDisplay,
    combinationsLog10,
    strengthTier: strength.tier,
    strengthLabel: strength.label,
    enabledCategories,
    customUniqueCount: customUnique,
    formula,
    substitution,
    summaryText,
    shareText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PasswordEntropyResult,
  pageUrl: string
): string {
  return [result.shareText, pageUrl].join('\n');
}

export function formatEntropyResult(bits: number): string {
  return `${trimNum(bits)} bits`;
}
