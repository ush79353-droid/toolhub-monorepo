/**
 * Factor Calculator — pure integer engine (sqrt divisor search + trial factorization).
 */

import {
  DISCLAIMER,
  MAX_ABS,
  MODEL_NOTE,
  type FactorPair,
  type FactorResult,
  type NumberClass,
  type PrimePower,
} from './types';

export { DISCLAIMER, MAX_ABS, MODEL_NOTE };

export function parseInteger(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return null;
  if (/[.]/.test(t) || /e/i.test(t)) return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

/** All positive divisors of |n|, ascending. */
export function calculateFactors(n: number): number[] {
  const abs = Math.abs(n);
  if (abs === 0) return [];
  const out: number[] = [];
  const limit = Math.floor(Math.sqrt(abs));
  for (let i = 1; i <= limit; i++) {
    if (abs % i === 0) {
      out.push(i);
      const q = abs / i;
      if (q !== i) out.push(q);
    }
  }
  return out.sort((a, b) => a - b);
}

export function calculateFactorPairs(n: number): FactorPair[] {
  const factors = calculateFactors(n);
  const abs = Math.abs(n);
  if (abs === 0) return [];
  const pairs: FactorPair[] = [];
  const seen = new Set<string>();
  for (const a of factors) {
    if (a > Math.sqrt(abs)) break;
    const b = abs / a;
    const key = `${a}x${b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pairs.push({ a, b, label: `${a}×${b}` });
  }
  return pairs;
}

/** Prime factorization of |n| as prime → exponent (empty for 0,1). */
export function calculatePrimeFactorization(n: number): Map<number, number> {
  let abs = Math.abs(n);
  const map = new Map<number, number>();
  if (abs <= 1) return map;
  for (let p = 2; p * p <= abs; p++) {
    while (abs % p === 0) {
      map.set(p, (map.get(p) ?? 0) + 1);
      abs = Math.floor(abs / p);
    }
  }
  if (abs > 1) map.set(abs, 1);
  return map;
}

export function formatPrimeFactorization(map: Map<number, number>): string {
  if (map.size === 0) return '';
  return [...map.entries()]
    .map(([p, e]) => (e === 1 ? String(p) : `${p}^${e}`))
    .join('×');
}

export function classifyNumber(n: number): NumberClass {
  if (n === 0) return 'zero';
  if (n < 0) return 'negative';
  if (n === 1) return 'one';
  const factors = calculateFactors(n);
  if (factors.length === 2) return 'prime';
  return 'composite';
}

export function classLabel(c: NumberClass): string {
  switch (c) {
    case 'prime':
      return 'Prime';
    case 'composite':
      return 'Composite';
    case 'one':
      return 'Neither prime nor composite (1)';
    case 'zero':
      return 'Neither prime nor composite (0 — infinitely many divisors)';
    case 'negative':
      return 'Negative — classify |n|; not prime/composite by definition';
  }
}

/** Simple factor-tree style lines from prime powers. */
export function generateFactorTreeLines(
  absolute: number,
  powers: readonly PrimePower[],
): string[] {
  if (absolute <= 1) return [];
  if (powers.length === 1 && powers[0]!.exponent === 1) {
    return [`${absolute} is prime → ${absolute}`];
  }
  const lines: string[] = [`Factor tree for ${absolute}:`];
  // Split into two composite chunks when possible for a readable tree
  const flat: number[] = [];
  for (const { prime, exponent } of powers) {
    for (let i = 0; i < exponent; i++) flat.push(prime);
  }
  if (flat.length >= 2) {
    const mid = Math.ceil(flat.length / 2);
    const left = flat.slice(0, mid).reduce((a, b) => a * b, 1);
    const right = flat.slice(mid).reduce((a, b) => a * b, 1);
    lines.push(`${absolute} = ${left} × ${right}`);
    if (left > 1 && !isPrime(left)) {
      lines.push(`${left} = ${formatFactorsProduct(left)}`);
    }
    if (right > 1 && !isPrime(right)) {
      lines.push(`${right} = ${formatFactorsProduct(right)}`);
    }
  }
  lines.push(`Therefore ${absolute} = ${formatPrimeFactorization(
    new Map(powers.map((p) => [p.prime, p.exponent])),
  )}`);
  return lines;
}

function formatFactorsProduct(n: number): string {
  const m = calculatePrimeFactorization(n);
  const parts: string[] = [];
  for (const [p, e] of m) {
    for (let i = 0; i < e; i++) parts.push(String(p));
  }
  return parts.join(' × ');
}

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

export function buildFactorResult(n: number): FactorResult {
  const absolute = Math.abs(n);
  const wasNegative = n < 0;
  const infiniteFactors = n === 0;

  if (infiniteFactors) {
    return {
      original: n,
      absolute: 0,
      wasNegative: false,
      factors: [],
      factorCount: 0,
      pairs: [],
      distinctPrimes: [],
      repeatedPrimes: [],
      primePowers: [],
      factorizationLabel: '',
      numberClass: 'zero',
      classLabel: classLabel('zero'),
      treeLines: [],
      primaryResult: '0 has infinitely many integer divisors',
      steps: [
        'Step 1 — Input: 0',
        'Step 2 — Every nonzero integer divides 0 (0 = d × 0)',
        'Step 3 — There is no finite positive-factor list for 0',
      ],
      secondaryLines: [
        'Classification: neither prime nor composite',
        'Positive factors: undefined (infinite)',
      ],
      explanation:
        'Zero is divisible by every nonzero integer, so it has infinitely many divisors.',
      infiniteFactors: true,
    };
  }

  const factors = calculateFactors(n);
  const pairs = calculateFactorPairs(n);
  const map = calculatePrimeFactorization(n);
  const primePowers: PrimePower[] = [...map.entries()].map(
    ([prime, exponent]) => ({ prime, exponent }),
  );
  const distinctPrimes = primePowers.map((p) => p.prime);
  const repeatedPrimes: number[] = [];
  for (const { prime, exponent } of primePowers) {
    for (let i = 0; i < exponent; i++) repeatedPrimes.push(prime);
  }
  const factorizationLabel =
    absolute === 1
      ? '1 (no prime factors)'
      : `${absolute} = ${formatPrimeFactorization(map)}`;
  const numberClass = classifyNumber(n);
  const treeLines = generateFactorTreeLines(absolute, primePowers);

  const steps: string[] = [
    `Step 1 — Input: n = ${n}${wasNegative ? ` (|n| = ${absolute})` : ''}`,
    `Step 2 — Test divisors up to √${absolute} ≈ ${Math.floor(Math.sqrt(absolute))}`,
    `Step 3 — Positive factors: ${factors.join(', ')}`,
    `Step 4 — Factor pairs: ${pairs.map((p) => p.label).join(', ') || '—'}`,
    absolute > 1
      ? `Step 5 — Prime factorization: ${factorizationLabel}`
      : 'Step 5 — 1 has no prime factorization',
    `Step 6 — Classification: ${classLabel(numberClass)}`,
  ];

  return {
    original: n,
    absolute,
    wasNegative,
    factors,
    factorCount: factors.length,
    pairs,
    distinctPrimes,
    repeatedPrimes,
    primePowers,
    factorizationLabel,
    numberClass,
    classLabel: classLabel(numberClass),
    treeLines,
    primaryResult: `Factors of ${absolute}: ${factors.join(', ')}`,
    steps,
    secondaryLines: [
      wasNegative ? `Original input: ${n} (using |n| = ${absolute})` : `n = ${n}`,
      `Positive factors (${factors.length}): ${factors.join(', ')}`,
      `Distinct primes: ${distinctPrimes.join(', ') || '—'}`,
      factorizationLabel,
      classLabel(numberClass),
      `Odd factor count ⇒ perfect square: ${factors.length % 2 === 1 ? 'yes' : 'no'}`,
    ],
    explanation:
      numberClass === 'prime'
        ? `${absolute} is prime — only factors are 1 and ${absolute}.`
        : numberClass === 'one'
          ? '1 has a single positive factor: itself.'
          : `${absolute} has ${factors.length} positive factors; ${factorizationLabel}.`,
    infiniteFactors: false,
  };
}

export function formatResultSummary(
  result: FactorResult,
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
