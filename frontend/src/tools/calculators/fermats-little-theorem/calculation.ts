/**
 * Fermat's Little Theorem — BigInt modular exponentiation (pure).
 */

import {
  DISCLAIMER,
  MAX_ABS_A,
  MAX_P,
  MODEL_NOTE,
  type FltResult,
} from './types';

export { DISCLAIMER, MAX_ABS_A, MAX_P, MODEL_NOTE };

export type ParseIntOk = { ok: true; value: bigint };
export type ParseIntErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'decimal' | 'too_large';
};

export function parseInteger(
  raw: string,
  maxAbs: bigint,
): ParseIntOk | ParseIntErr {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/[.]/.test(t) || /e/i.test(t)) return { ok: false, reason: 'decimal' };
  if (!/^-?\d+$/.test(t)) return { ok: false, reason: 'invalid' };
  const neg = t.startsWith('-');
  const digits = (neg ? t.slice(1) : t).replace(/^0+(?=\d)/, '') || '0';
  if (digits.length > 18) return { ok: false, reason: 'too_large' };
  const value = BigInt(neg ? `-${digits}` : digits);
  const abs = value < 0n ? -value : value;
  if (abs > maxAbs) return { ok: false, reason: 'too_large' };
  return { ok: true, value };
}

export function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

/** Non-negative residue in [0, m). */
export function modNorm(a: bigint, m: bigint): bigint {
  if (m <= 0n) throw new Error('modulus must be positive');
  const r = a % m;
  return r < 0n ? r + m : r;
}

export function isPrimeBig(n: bigint): boolean {
  if (n <= 1n) return false;
  if (n <= 3n) return true;
  if (n % 2n === 0n || n % 3n === 0n) return false;
  for (let i = 5n; i * i <= n; i += 6n) {
    if (n % i === 0n || n % (i + 2n) === 0n) return false;
  }
  return true;
}

/** Binary modular exponentiation: base^exp mod modulus (modulus > 0). */
export function modularExponentiation(
  base: bigint,
  exponent: bigint,
  modulus: bigint,
): bigint {
  if (modulus <= 0n) throw new Error('modulus must be positive');
  if (exponent < 0n) throw new Error('exponent must be non-negative');
  let result = 1n;
  let b = modNorm(base, modulus);
  let e = exponent;
  while (e > 0n) {
    if (e % 2n === 1n) {
      result = (result * b) % modulus;
    }
    b = (b * b) % modulus;
    e /= 2n;
  }
  return result;
}

export function buildFltResult(a: bigint, p: bigint): FltResult | { error: string } {
  if (p <= 1n) {
    return { error: 'p must be an integer greater than 1.' };
  }
  if (!isPrimeBig(p)) {
    return { error: 'p must be a prime number.' };
  }

  const g = gcd(a, p);
  const coprime = g === 1n;
  const aMod = modNorm(a, p);
  const exp = p - 1n;
  const powPm1 = modularExponentiation(a, exp, p);
  const powP = modularExponentiation(a, p, p);
  const generalHolds = powP === aMod;

  let standardHolds: boolean | null = null;
  let verifiedBadge: FltResult['verifiedBadge'] = 'general';
  let inverse: string | null = null;

  if (coprime) {
    standardHolds = powPm1 === 1n;
    verifiedBadge = standardHolds ? 'verified' : 'invalid';
    // a^{-1} ≡ a^{p-2} (mod p)
    inverse = modularExponentiation(a, p - 2n, p).toString();
  } else {
    standardHolds = null;
    verifiedBadge = 'general';
  }

  const aStr = a.toString();
  const pStr = p.toString();
  const primaryResult = coprime
    ? `${aStr}^${exp.toString()} ≡ ${powPm1.toString()} (mod ${pStr})`
    : `gcd(${aStr},${pStr})≠1 — standard form N/A; a^p ≡ a (mod p): ${
        generalHolds ? 'holds' : 'fails'
      }`;

  const steps: string[] = [
    `Step 1 — Inputs: a = ${aStr}, p = ${pStr}`,
    `Step 2 — Primality: ${pStr} is prime ✓`,
    `Step 3 — gcd(a,p) = ${g.toString()}${
      coprime ? ' (coprime)' : ' (not coprime — standard form does not apply)'
    }`,
  ];

  if (coprime) {
    steps.push(
      `Step 4 — Apply FLT: a^(p−1) ≡ 1 (mod p) → ${aStr}^${exp.toString()} (mod ${pStr})`,
    );
    steps.push(
      `Step 5 — Modular exponentiation: ${aStr}^${exp.toString()} ≡ ${powPm1.toString()} (mod ${pStr})`,
    );
    steps.push(
      standardHolds
        ? `Step 6 — Theorem verified: result is 1`
        : `Step 6 — Unexpected: result is ${powPm1.toString()}, not 1`,
    );
    if (inverse != null) {
      steps.push(
        `Step 7 — Modular inverse: a^(p−2) ≡ ${inverse} (mod ${pStr})`,
      );
    }
  } else {
    steps.push(
      `Step 4 — Standard a^(p−1)≡1 does not apply (p divides a, or share a factor)`,
    );
    steps.push(
      `Step 5 — Check general form a^p ≡ a (mod p): ${aStr}^${pStr} ≡ ${powP.toString()}, a ≡ ${aMod.toString()} (mod ${pStr})`,
    );
    steps.push(
      generalHolds
        ? 'Step 6 — General congruence holds'
        : 'Step 6 — General congruence failed (unexpected for prime p)',
    );
  }

  return {
    a: aStr,
    p: pStr,
    exponent: exp.toString(),
    isPrimeP: true,
    gcd: g.toString(),
    coprime,
    powPm1: powPm1.toString(),
    powP: powP.toString(),
    aModP: aMod.toString(),
    standardHolds,
    generalHolds,
    inverse,
    primaryResult,
    verifiedBadge,
    steps,
    secondaryLines: [
      `a = ${aStr}`,
      `p = ${pStr} (prime)`,
      `p − 1 = ${exp.toString()}`,
      `gcd(a,p) = ${g.toString()}`,
      `a^(p−1) mod p = ${powPm1.toString()}`,
      `a^p mod p = ${powP.toString()}`,
      `a mod p = ${aMod.toString()}`,
      inverse != null ? `a⁻¹ ≡ ${inverse} (mod ${pStr})` : '',
      generalHolds ? 'General form a^p ≡ a (mod p): holds' : '',
    ].filter(Boolean),
    explanation: coprime
      ? standardHolds
        ? `Since p is prime and gcd(a,p)=1, Fermat’s Little Theorem holds: ${aStr}^${exp.toString()} ≡ 1 (mod ${pStr}).`
        : 'Unexpected modular result for prime p with coprime a.'
      : `p divides a (or they share a factor), so a^(p−1)≡1 is not claimed. The general identity a^p ≡ a (mod p) ${
          generalHolds ? 'still holds' : 'failed'
        }.`,
  };
}

export function formatResultSummary(
  result: FltResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
