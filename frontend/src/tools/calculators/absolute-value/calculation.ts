/**
 * Absolute value |x| — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AbsoluteValueResult,
  type NumberSignKind,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function calculateAbsoluteValue(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  const v = Math.abs(x);
  return Number.isFinite(v) ? (Object.is(v, -0) ? 0 : v) : null;
}

export function classifySign(x: number): NumberSignKind {
  if (x > 0) return 'positive';
  if (x < 0) return 'negative';
  return 'zero';
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(normalized)) return String(normalized);
  return normalized.toFixed(10).replace(/\.?0+$/, '');
}

export function getAbsoluteValueExplanation(x: number): string {
  if (x > 0) {
    return 'The number is already non-negative, so its absolute value remains unchanged.';
  }
  if (x < 0) {
    return 'The number is negative, so |x| = −x flips the sign to positive. Absolute value is the non-negative distance from zero.';
  }
  return 'Zero has an absolute value of zero.';
}

export function buildAbsoluteValueResult(x: number): AbsoluteValueResult | null {
  const abs = calculateAbsoluteValue(x);
  if (abs == null) return null;

  const signKind = classifySign(x);
  const formattedX = formatNum(x);
  const formattedAbs = formatNum(abs);
  const explanation = getAbsoluteValueExplanation(x);

  const steps =
    x < 0
      ? [
          `Step 1 — Input: x = ${formattedX}`,
          'Step 2 — Piecewise: since x < 0, |x| = −x',
          `Step 3 — |x| = −(${formattedX}) = ${formattedAbs}`,
          `Step 4 — Result: |${formattedX}| = ${formattedAbs}`,
        ]
      : x > 0
        ? [
            `Step 1 — Input: x = ${formattedX}`,
            'Step 2 — Piecewise: since x ≥ 0, |x| = x',
            `Step 3 — |x| = ${formattedAbs}`,
            `Step 4 — Result: |${formattedX}| = ${formattedAbs}`,
          ]
        : [
            'Step 1 — Input: x = 0',
            'Step 2 — By definition |0| = 0',
            'Step 3 — Result: |0| = 0',
          ];

  const numberType =
    signKind === 'positive'
      ? 'Positive number'
      : signKind === 'negative'
        ? 'Negative number'
        : 'Zero';

  return {
    x,
    abs,
    signKind,
    formattedX,
    formattedAbs,
    primaryResult: `Absolute Value Result: ${formattedAbs}`,
    steps,
    secondaryLines: [
      `Original input: ${formattedX}`,
      `Absolute value: ${formattedAbs}`,
      `Number type: ${numberType}`,
      `|x| = ${formattedAbs}`,
    ],
    explanation,
  };
}

export function formatResultSummary(
  result: AbsoluteValueResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    result.explanation,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
