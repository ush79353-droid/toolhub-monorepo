/**
 * Floor ⌊x⌋ — pure engine (Math.floor, not round/trunc/ceil).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type FloorResult,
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
  return Object.is(n, -0) ? 0 : n;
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
 * Greatest integer ≤ x.
 * Uses Math.floor; near-integers snap to that integer first.
 */
export function calculateFloor(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  if (isIntegerValue(x)) {
    const n = Math.round(x);
    return Object.is(n, -0) ? 0 : n;
  }
  const f = Math.floor(x);
  if (!Number.isFinite(f)) return null;
  return Object.is(f, -0) ? 0 : f;
}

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

export function buildFloorResult(x: number): FloorResult | null {
  const floor = calculateFloor(x);
  const ceiling = calculateCeiling(x);
  if (floor == null || ceiling == null) return null;

  const isInteger = isIntegerValue(x);
  const xVal = isInteger ? Math.round(x) : x;
  const formattedX = formatNum(xVal);
  const formattedFloor = formatNum(floor);
  const formattedCeiling = formatNum(ceiling);
  const diff = xVal - floor;
  const differenceFormatted = formatNum(Object.is(diff, -0) ? 0 : diff);

  let steps: string[];
  if (isInteger) {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      'Step 2 — x is already an integer',
      `Step 3 — By definition ⌊n⌋ = n for n ∈ ℤ`,
      `Step 4 — ⌊${formattedX}⌋ = ${formattedFloor}`,
    ];
  } else if (x > 0) {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      `Step 2 — Integers ≤ ${formattedX} include …, ${floor - 1}, ${floor}`,
      `Step 3 — Greatest qualifying integer is ${formattedFloor}`,
      `Step 4 — ⌊${formattedX}⌋ = ${formattedFloor}`,
    ];
  } else {
    steps = [
      `Step 1 — Input: x = ${formattedX}`,
      `Step 2 — Integers ≤ ${formattedX} include …, ${floor - 1}, ${floor}`,
      `Step 3 — Greatest qualifying integer is ${formattedFloor} (toward −∞, not toward zero)`,
      `Step 4 — ⌊${formattedX}⌋ = ${formattedFloor}`,
    ];
  }

  return {
    x: xVal,
    floor,
    ceiling,
    isInteger,
    formattedX,
    formattedFloor,
    formattedCeiling,
    differenceFormatted,
    primaryResult: `⌊${formattedX}⌋ = ${formattedFloor}`,
    steps,
    secondaryLines: [
      `x = ${formattedX}`,
      `Floor of x = ${formattedFloor}`,
      `x − ⌊x⌋ = ${differenceFormatted}`,
      isInteger ? 'Input is an integer' : 'Input is not an integer',
    ],
    explanation: isInteger
      ? 'The floor of an integer equals the integer itself.'
      : `${formattedFloor} is the greatest integer less than or equal to ${formattedX}.`,
  };
}

export function formatResultSummary(
  result: FloorResult,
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
