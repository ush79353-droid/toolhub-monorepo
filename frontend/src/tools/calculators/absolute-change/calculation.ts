/**
 * Absolute change X = b − a — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AbsoluteChangeResult,
  type ChangeDirectionLabel,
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

/** Signed absolute change: final − initial. */
export function calculateAbsoluteChange(
  initial: number,
  final: number,
): number | null {
  if (!Number.isFinite(initial) || !Number.isFinite(final)) return null;
  const v = final - initial;
  return Number.isFinite(v) ? (Object.is(v, -0) ? 0 : v) : null;
}

export function calculateAbsoluteMagnitude(change: number): number {
  return Math.abs(change);
}

export function determineChangeDirection(
  change: number,
): ChangeDirectionLabel {
  if (change > 0) return 'Increase';
  if (change < 0) return 'Decrease';
  return 'No change';
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  // Trim trailing zeros for clean display while keeping decimals when needed
  if (Number.isInteger(normalized)) return String(normalized);
  const s = normalized.toFixed(10).replace(/\.?0+$/, '');
  return s;
}

function formatSigned(n: number): string {
  if (n > 0) return `+${formatNum(n)}`;
  return formatNum(n);
}

export function buildAbsoluteChangeResult(
  initial: number,
  final: number,
): AbsoluteChangeResult | null {
  const change = calculateAbsoluteChange(initial, final);
  if (change == null) return null;

  const magnitude = calculateAbsoluteMagnitude(change);
  const direction = determineChangeDirection(change);
  const signedLabel = formatSigned(change);
  const aStr = formatNum(initial);
  const bStr = formatNum(final);
  const xStr = formatNum(change);

  const computeStep =
    initial < 0
      ? `Step 3 — Compute X = ${bStr} − (${aStr}) = ${bStr} + ${formatNum(Math.abs(initial))}`
      : `Step 3 — Compute X = ${bStr} − ${aStr}`;

  const steps = [
    `Step 1 — Identify values: a = ${aStr}, b = ${bStr}`,
    'Step 2 — Apply X = b − a',
    computeStep,
    `Step 4 — Absolute change X = ${xStr}`,
    `Step 5 — Direction: ${direction}; magnitude |X| = ${formatNum(magnitude)}`,
  ];

  let explanation: string;
  if (change > 0) {
    explanation = `The value increased by ${formatNum(magnitude)}.`;
  } else if (change < 0) {
    explanation = `The value decreased by ${formatNum(magnitude)}.`;
  } else {
    explanation = 'There was no change.';
  }

  return {
    initial,
    final,
    change,
    magnitude,
    direction,
    signedLabel,
    primaryResult: `Absolute change: ${signedLabel}`,
    steps,
    secondaryLines: [
      `Initial value (a): ${aStr}`,
      `Final value (b): ${bStr}`,
      `X = b − a = ${xStr}`,
      `Direction: ${direction}`,
      `Magnitude |X|: ${formatNum(magnitude)}`,
    ],
    explanation,
  };
}

export function formatResultSummary(
  result: AbsoluteChangeResult,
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
