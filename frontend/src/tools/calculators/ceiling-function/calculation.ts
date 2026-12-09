/**
 * Ceiling ⌈x⌉ — pure engine (Math.ceil, not round/floor).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CeilingResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const INT_EPS = 1e-10;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(normalized)) return String(normalized);
  return normalized
    .toFixed(12)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

/** True if x is an integer (within tiny float tolerance). */
export function isIntegerValue(x: number): boolean {
  if (!Number.isFinite(x)) return false;
  return Math.abs(x - Math.round(x)) < INT_EPS;
}

/**
 * Smallest integer ≥ x.
 * Uses Math.ceil; near-integers snap to that integer first.
 */
export function calculateCeiling(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  if (isIntegerValue(x)) {
    const n = Math.round(x);
    return Object.is(n, -0) ? 0 : n;
  }
  const c = Math.ceil(x);
  if (!Number.isFinite(c)) return null;
  return Object.is(c, -0) ? 0 : c;
}

export function buildCeilingResult(x: number): CeilingResult | null {
  const ceiling = calculateCeiling(x);
  if (ceiling == null) return null;

  const isInteger = isIntegerValue(x);
  const formattedX = formatNum(isInteger ? Math.round(x) : x);
  const formattedCeiling = formatNum(ceiling);

  let steps: string[];
  if (isInteger) {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      'Step 2 — x is already an integer',
      `Step 3 — By definition ⌈n⌉ = n for n ∈ ℤ`,
      `Step 4 — ⌈${formattedX}⌉ = ${formattedCeiling}`,
    ];
  } else if (x > 0) {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      `Step 2 — Integers ≥ ${formattedX} include ${formattedCeiling}, ${ceiling + 1}, …`,
      `Step 3 — Smallest qualifying integer is ${formattedCeiling}`,
      `Step 4 — ⌈${formattedX}⌉ = ${formattedCeiling}`,
    ];
  } else {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      `Step 2 — Integers ≥ ${formattedX} include ${formattedCeiling}, ${ceiling + 1}, …`,
      `Step 3 — Smallest qualifying integer is ${formattedCeiling} (toward +∞, not more negative)`,
      `Step 4 — ⌈${formattedX}⌉ = ${formattedCeiling}`,
    ];
  }

  return {
    x: isInteger ? Math.round(x) : x,
    ceiling,
    isInteger,
    formattedX,
    formattedCeiling,
    primaryResult: `⌈${formattedX}⌉ = ${formattedCeiling}`,
    steps,
    secondaryLines: [
      `x = ${formattedX}`,
      `Ceiling of x = ${formattedCeiling}`,
      isInteger ? 'Input is an integer' : 'Input is not an integer',
    ],
    explanation:
      'The ceiling function returns the smallest integer greater than or equal to the entered number.',
  };
}

export function formatResultSummary(
  result: CeilingResult,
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
