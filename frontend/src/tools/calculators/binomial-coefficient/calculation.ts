/**
 * Binomial coefficient — pure BigInt engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MAX_N,
  MODEL_NOTE,
  type BinomialCoefficientResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MAX_N };

/**
 * Exact C(n, k) via multiplicative formula.
 * Uses k = min(k, n−k). Returns 0 when k > n (combinatorial convention).
 */
export function calculateBinomialCoefficient(n: number, k: number): bigint {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) {
    throw new Error('n and k must be non-negative integers.');
  }
  if (k > n) return 0n;
  if (k === 0 || k === n) return 1n;

  let kk = k;
  if (n - kk < kk) kk = n - kk;

  // Multiplicative form: Π_{i=1..k} (n−k+i)/i — exact at each step for integers.
  let result = 1n;
  for (let i = 1; i <= kk; i++) {
    result = (result * BigInt(n - kk + i)) / BigInt(i);
  }
  return result;
}

/** Small factorial for step display only (n ≤ 20). */
export function factorialSmall(n: number): bigint | null {
  if (!Number.isInteger(n) || n < 0 || n > 20) return null;
  let f = 1n;
  for (let i = 2; i <= n; i++) f *= BigInt(i);
  return f;
}

export function formatBigIntGrouped(value: bigint): string {
  const neg = value < 0n;
  const s = (neg ? -value : value).toString();
  const withCommas = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return neg ? `-${withCommas}` : withCommas;
}

export function parseNonNegativeInteger(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || !Number.isSafeInteger(n)) return null;
  return n;
}

export function buildBinomialResult(
  n: number,
  k: number,
): BinomialCoefficientResult {
  const value = calculateBinomialCoefficient(n, k);
  const formatted = formatBigIntGrouped(value);
  const isZeroConvention = k > n;
  const expression = `C(${n}, ${k}) = ${formatted}`;

  const steps: string[] = [];
  steps.push(`Step 1: C(n, k) = n! / (k! (n − k)!)`);
  steps.push(`Step 2: n = ${n}, k = ${k}`);

  if (isZeroConvention) {
    steps.push(`Step 3: k > n ⇒ C(${n}, ${k}) = 0 by convention`);
  } else if (k === 0 || k === n) {
    steps.push(`Step 3: C(${n}, ${k}) = 1`);
  } else {
    const kk = Math.min(k, n - k);
    steps.push(
      `Step 3: Use C(n, k) = C(n, n−k) and compute product for r = ${kk}`,
    );
    const fn = factorialSmall(n);
    const fk = factorialSmall(k);
    const fnk = factorialSmall(n - k);
    if (fn != null && fk != null && fnk != null) {
      steps.push(
        `Step 4: ${n}! / (${k}! · ${n - k}!) = ${formatBigIntGrouped(fn)} / (${formatBigIntGrouped(fk)} · ${formatBigIntGrouped(fnk)}) = ${formatted}`,
      );
    } else {
      steps.push(
        `Step 4: Multiplicative product → C(${n}, ${k}) = ${formatted}`,
      );
    }
  }

  return {
    n,
    k,
    value,
    formatted,
    expression,
    steps,
    secondaryLines: [
      `n = ${n}`,
      `k = ${k}`,
      `C(${n}, ${k}) = ${formatted}`,
      isZeroConvention
        ? 'Note: k > n ⇒ binomial coefficient is 0'
        : `Also C(${n}, ${n - k}) = ${formatted}`,
    ],
    explanation: isZeroConvention
      ? `C(${n}, ${k}) = 0 because you cannot choose ${k} items from ${n}.`
      : `There are ${formatted} ways to choose ${k} items from ${n} (order does not matter).`,
    isZeroConvention,
  };
}

export function formatResultSummary(
  result: BinomialCoefficientResult,
  pageUrl: string,
): string {
  return [
    result.expression,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

/** First rows of Pascal's triangle as binomial coefficients. */
export function pascalTriangleRows(maxRow: number): readonly (readonly bigint[])[] {
  const rows: bigint[][] = [];
  for (let n = 0; n <= maxRow; n++) {
    const row: bigint[] = [];
    for (let k = 0; k <= n; k++) {
      row.push(calculateBinomialCoefficient(n, k));
    }
    rows.push(row);
  }
  return rows;
}
