/**
 * Password Entropy Calculator — theoretical entropy from length × charset pool.
 */

export const MODEL_NOTE =
  'H = L × log₂(N) assumes each character is chosen independently and uniformly from the configured unique pool. Human-chosen passwords are usually less random than this theoretical maximum.';

export const DISCLAIMER =
  'Educational estimate only. Real security also depends on uniqueness, hashing, MFA, phishing resistance, and whether the password appears in breach corpora. This tool never asks for or stores your actual password.';

export const GUIDANCE_NOTE =
  'Toggle character classes, set length, optionally add custom glyphs. Defaults: a–z · A–Z · 0–9 · symbols · length 12.';

/** Printable ASCII punctuation/symbols excluding space (32 unique). */
export const DEFAULT_SYMBOLS =
  '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';

export const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
export const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const DIGITS = '0123456789';

export type StrengthTier =
  | 'very-weak'
  | 'weak'
  | 'moderate'
  | 'strong'
  | 'very-strong';

/** Documented entropy-bit thresholds (theoretical uniform pool). */
export const STRENGTH_THRESHOLDS: readonly {
  minBits: number;
  tier: StrengthTier;
  label: string;
}[] = [
  { minBits: 80, tier: 'very-strong', label: 'Very strong' },
  { minBits: 60, tier: 'strong', label: 'Strong' },
  { minBits: 36, tier: 'moderate', label: 'Moderate' },
  { minBits: 28, tier: 'weak', label: 'Weak' },
  { minBits: 0, tier: 'very-weak', label: 'Very weak' },
];

export interface PasswordEntropyInput {
  lowercase: boolean;
  uppercase: boolean;
  digits: boolean;
  symbols: boolean;
  customEnabled: boolean;
  customChars: string;
  length: string;
}

export interface PasswordEntropyResult {
  poolSize: number;
  length: number;
  entropyBits: number;
  combinationsDisplay: string;
  combinationsLog10: number;
  strengthTier: StrengthTier;
  strengthLabel: string;
  enabledCategories: string[];
  customUniqueCount: number;
  formula: string;
  substitution: string;
  summaryText: string;
  /** Share-safe summary — no custom character glyphs. */
  shareText: string;
  modelNote: string;
  disclaimer: string;
}

export type PeFieldErrors = {
  form?: string;
  length?: string;
  pool?: string;
  customChars?: string;
};

export function createEmptyInput(): PasswordEntropyInput {
  return {
    lowercase: true,
    uppercase: true,
    digits: true,
    symbols: true,
    customEnabled: false,
    customChars: '',
    length: '12',
  };
}

export function createBlankInput(): PasswordEntropyInput {
  return {
    lowercase: false,
    uppercase: false,
    digits: false,
    symbols: false,
    customEnabled: false,
    customChars: '',
    length: '',
  };
}
