/**
 * Fermat's Little Theorem Calculator — a^(p−1) ≡ 1 (mod p).
 */

export const MODEL_NOTE =
  'Enter integer a and prime p. When gcd(a,p)=1, Fermat says a^(p−1) ≡ 1 (mod p). Always a^p ≡ a (mod p) for prime p.';

export const DISCLAIMER =
  'Educational number-theory helper. Uses exact BigInt modular exponentiation. Fermat primality screening is probabilistic and is explained in the guide only — the calculator requires a verified prime modulus.';

export const MAX_ABS_A = 1_000_000_000_000n; // 1e12
export const MAX_P = 1_000_000_000_000n; // 1e12

export interface FltInput {
  a: string;
  p: string;
}

export interface FltResult {
  a: string;
  p: string;
  exponent: string;
  isPrimeP: boolean;
  gcd: string;
  coprime: boolean;
  /** a^(p-1) mod p */
  powPm1: string;
  /** a^p mod p */
  powP: string;
  /** a mod p (normalized) */
  aModP: string;
  standardHolds: boolean | null;
  generalHolds: boolean;
  inverse: string | null;
  primaryResult: string;
  verifiedBadge: 'verified' | 'general' | 'invalid';
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FltFieldErrors = {
  form?: string;
  a?: string;
  p?: string;
};

export function createDefaultInput(): FltInput {
  return { a: '3', p: '7' };
}

export function createBlankInput(): FltInput {
  return { a: '', p: '' };
}
