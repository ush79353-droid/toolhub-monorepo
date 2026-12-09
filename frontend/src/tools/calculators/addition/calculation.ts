/**
 * Addition A + B = C — decimal-safe pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AdditionResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const MAX_SCALE = 12;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

/** Decimal places from the typed string (preferred) or number. */
export function decimalScale(rawOrNumber: string | number): number {
  if (typeof rawOrNumber === 'number') {
    if (!Number.isFinite(rawOrNumber) || Number.isInteger(rawOrNumber)) return 0;
    const s = rawOrNumber.toString().toLowerCase();
    if (s.includes('e')) {
      const [mant = '', expStr = '0'] = s.split('e');
      const exp = Number(expStr);
      const frac = (mant.split('.')[1] ?? '').length;
      return Math.max(0, Math.min(MAX_SCALE, frac - exp));
    }
    return Math.min(MAX_SCALE, (s.split('.')[1] ?? '').length);
  }
  const t = rawOrNumber.trim().replace(/,/g, '').toLowerCase();
  if (t.includes('e')) {
    const [mant = '', expStr = '0'] = t.split('e');
    const exp = Number(expStr);
    const frac = (mant.split('.')[1] ?? '').length;
    return Math.max(0, Math.min(MAX_SCALE, frac - exp));
  }
  const i = t.indexOf('.');
  if (i < 0) return 0;
  return Math.min(MAX_SCALE, t.length - i - 1);
}

/**
 * Decimal-safe sum: scale to integers, add, then divide.
 * Fixes 0.1 + 0.2 → 0.3 display.
 */
export function addNumbers(
  a: number,
  b: number,
  scaleA = 0,
  scaleB = 0,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const scale = Math.min(MAX_SCALE, Math.max(scaleA, scaleB, 0));
  const factor = 10 ** scale;
  const sumInt = Math.round(a * factor) + Math.round(b * factor);
  if (!Number.isSafeInteger(sumInt) && Math.abs(sumInt) > Number.MAX_SAFE_INTEGER) {
    // Fall back to float add when scaled ints overflow safe range
    const fallback = a + b;
    return Number.isFinite(fallback) ? fallback : null;
  }
  const sum = sumInt / factor;
  if (!Number.isFinite(sum)) return null;
  return Object.is(sum, -0) ? 0 : sum;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(normalized)) return String(normalized);
  // Trim trailing zeros while keeping meaningful decimals
  return normalized
    .toFixed(MAX_SCALE)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function buildAdditionResult(
  a: number,
  b: number,
  aRaw: string,
  bRaw: string,
): AdditionResult | null {
  const sum = addNumbers(a, b, decimalScale(aRaw), decimalScale(bRaw));
  if (sum == null) return null;

  const formattedA = formatNum(a);
  const formattedB = formatNum(b);
  const formattedSum = formatNum(sum);

  const steps = [
    `Step 1 — Identify addends: A = ${formattedA}, B = ${formattedB}`,
    'Step 2 — Apply C = A + B',
    `Step 3 — Compute ${formattedA} + ${formattedB}`,
    `Step 4 — Sum C = ${formattedSum}`,
  ];

  return {
    a,
    b,
    sum,
    formattedA,
    formattedB,
    formattedSum,
    primaryResult: formattedSum,
    steps,
    secondaryLines: [
      `First number (A): ${formattedA}`,
      `Second number (B): ${formattedB}`,
      `Sum (C): ${formattedSum}`,
      `A + B = ${formattedSum}`,
    ],
    explanation: `${formattedA} + ${formattedB} = ${formattedSum}`,
  };
}

export function formatResultSummary(
  result: AdditionResult,
  pageUrl: string,
): string {
  return [
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
