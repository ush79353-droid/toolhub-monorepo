/**
 * Factorial — pure BigInt engine.
 */

import {
  DISCLAIMER,
  MAX_N,
  MODEL_NOTE,
  type FactorialResult,
} from './types';

export { DISCLAIMER, MAX_N, MODEL_NOTE };

export type ParseNOk = { ok: true; n: number };
export type ParseNErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'negative' | 'decimal' | 'too_large';
};

export function parseNonNegInt(raw: string): ParseNOk | ParseNErr {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/[.]/.test(t) || /e/i.test(t)) return { ok: false, reason: 'decimal' };
  if (!/^-?\d+$/.test(t)) return { ok: false, reason: 'invalid' };
  if (t.startsWith('-')) return { ok: false, reason: 'negative' };
  const digits = t.replace(/^0+(?=\d)/, '') || '0';
  if (digits.length > 6) return { ok: false, reason: 'too_large' };
  const n = Number(digits);
  if (!Number.isInteger(n) || n < 0) return { ok: false, reason: 'invalid' };
  if (n > MAX_N) return { ok: false, reason: 'too_large' };
  return { ok: true, n };
}

/** Exact n! as BigInt. */
export function calculateFactorial(n: number): bigint {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('factorial requires non-negative integer');
  }
  let r = 1n;
  for (let i = 2; i <= n; i++) {
    r *= BigInt(i);
  }
  return r;
}

/** Check n! = n × (n−1)! for n ≥ 1. */
export function recursiveIdentityHolds(n: number): boolean {
  if (n < 1) return true;
  const a = calculateFactorial(n);
  const b = BigInt(n) * calculateFactorial(n - 1);
  return a === b;
}

export function generateExpansion(n: number): string {
  if (n === 0) return '1 (by definition)';
  if (n === 1) return '1';
  const parts: string[] = [];
  for (let i = n; i >= 1; i--) parts.push(String(i));
  return parts.join('×');
}

export function formatBigIntGrouped(value: bigint): string {
  const s = value.toString();
  const neg = s.startsWith('-');
  const body = neg ? s.slice(1) : s;
  const withCommas = body.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + withCommas;
}

export function buildFactorialResult(n: number): FactorialResult {
  const valueBig = calculateFactorial(n);
  const value = valueBig.toString();
  const valueGrouped = formatBigIntGrouped(valueBig);
  const notation = `${n}!`;
  const expansion = generateExpansion(n);
  const termCount = n === 0 ? 0 : n;

  const steps: string[] = [
    `Step 1 — Input: n = ${n}`,
    n === 0
      ? 'Step 2 — Apply definition: 0! = 1'
      : n === 1
        ? 'Step 2 — Apply definition: 1! = 1'
        : `Step 2 — Expand: ${notation} = ${expansion}`,
    n > 1
      ? `Step 3 — Multiply: ${expansion} = ${valueGrouped}`
      : `Step 3 — Result: ${notation} = ${valueGrouped}`,
    n >= 1
      ? `Step 4 — Check: ${n}! = ${n} × (${n - 1})! → ${recursiveIdentityHolds(n) ? 'holds' : 'fails'}`
      : 'Step 4 — Base case 0! = 1',
  ];

  return {
    n,
    value,
    notation,
    expansion,
    termCount,
    primaryResult: `${notation} = ${valueGrouped}`,
    steps,
    secondaryLines: [
      `n = ${n}`,
      `Notation: ${notation}`,
      n > 1 ? `Expansion: ${expansion}` : `Expansion: ${expansion}`,
      `Exact value: ${valueGrouped}`,
      `Multiplication terms: ${termCount}`,
      `Digits in result: ${value.length}`,
    ],
    explanation:
      n === 0
        ? 'By definition, 0! = 1 (empty product).'
        : n === 1
          ? '1! = 1.'
          : `${notation} is the product of the integers from ${n} down to 1.`,
  };
}

export function formatResultSummary(
  result: FactorialResult,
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
