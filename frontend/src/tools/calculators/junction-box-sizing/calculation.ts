/**
 * Junction / pull box sizing — NEC 2020 Art. 314.28.
 *
 * Straight pull: L ≥ 8 × largest raceway trade size
 * Angle / U pull (per row): L ≥ 6 × largest + sum(other trade sizes in row)
 * Take max of constraints for each box dimension.
 *
 * Horizontal dim: straight horizontal + angle left/right
 * Vertical dim: straight vertical + angle top/bottom
 *
 * Omni example: horiz straight 2½ → 20"; left angle 4+1½+1½+1 → 28";
 * bottom 2+2+2 → 16" → 28×16 in.
 */

import type {
  AngleSideInput,
  JunctionBoxResult,
  TradeSizeKey,
} from './types';

export const SOURCE_NOTE =
  'NEC 2020 Art. 314.28: straight ≥8× largest trade size; angle ≥6× largest + other trade sizes in the same row.';

export const DISCLAIMER =
  'Educational estimate for 4 AWG and larger pulls per NEC 2020 314.28. Not a substitute for a qualified electrician or AHJ review.';

export const TRADE_OPTIONS: { key: TradeSizeKey; label: string; inches: number }[] =
  [
    { key: '0.5', label: '½ in', inches: 0.5 },
    { key: '0.75', label: '¾ in', inches: 0.75 },
    { key: '1', label: '1 in', inches: 1 },
    { key: '1.25', label: '1¼ in', inches: 1.25 },
    { key: '1.5', label: '1½ in', inches: 1.5 },
    { key: '2', label: '2 in', inches: 2 },
    { key: '2.5', label: '2½ in', inches: 2.5 },
    { key: '3', label: '3 in', inches: 3 },
    { key: '3.5', label: '3½ in', inches: 3.5 },
    { key: '4', label: '4 in', inches: 4 },
    { key: '5', label: '5 in', inches: 5 },
    { key: '6', label: '6 in', inches: 6 },
  ];

const TRADE_IN: Record<string, number> = Object.fromEntries(
  TRADE_OPTIONS.map((t) => [t.key, t.inches]),
);

export function tradeInches(key: TradeSizeKey): number | null {
  if (!key) return null;
  return TRADE_IN[key] ?? null;
}

export function straightPullMin(largestIn: number): number {
  return 8 * largestIn;
}

/** Angle row: 6×largest + sum of others (not including largest again). */
export function angleRowMin(tradeSizesIn: number[]): number {
  if (tradeSizesIn.length === 0) {
    throw new Error('Angle pull row needs at least one conduit');
  }
  const sorted = [...tradeSizesIn].sort((a, b) => b - a);
  const largest = sorted[0]!;
  const others = sorted.slice(1);
  return 6 * largest + others.reduce((s, x) => s + x, 0);
}

function sideMax(side: AngleSideInput): number {
  if (!side.enabled) return 0;
  let max = 0;
  for (let i = 0; i < side.rowCount; i++) {
    const row = side.rows[i]!;
    const sizes: number[] = [];
    const largest = tradeInches(row.largest);
    if (largest === null) {
      throw new Error('Select the largest conduit for each angle row');
    }
    sizes.push(largest);
    for (const a of row.additional) {
      const v = tradeInches(a);
      if (v !== null) sizes.push(v);
    }
    max = Math.max(max, angleRowMin(sizes));
  }
  return max;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateJunctionBox(input: {
  straightHorizontal: TradeSizeKey;
  straightVertical: TradeSizeKey;
  left: AngleSideInput;
  right: AngleSideInput;
  top: AngleSideInput;
  bottom: AngleSideInput;
}): JunctionBoxResult {
  const hStraight = tradeInches(input.straightHorizontal);
  const vStraight = tradeInches(input.straightVertical);

  const anyAngle =
    input.left.enabled ||
    input.right.enabled ||
    input.top.enabled ||
    input.bottom.enabled;

  if (hStraight === null && vStraight === null && !anyAngle) {
    throw new Error('Select at least one conduit size');
  }

  let minLength = 0;
  let minHeight = 0;

  if (hStraight !== null) minLength = Math.max(minLength, straightPullMin(hStraight));
  if (vStraight !== null) minHeight = Math.max(minHeight, straightPullMin(vStraight));

  minLength = Math.max(minLength, sideMax(input.left), sideMax(input.right));
  minHeight = Math.max(minHeight, sideMax(input.top), sideMax(input.bottom));

  if (!(minLength > 0) && !(minHeight > 0)) {
    throw new Error('Could not determine box dimensions from the selection');
  }

  // If only one axis constrained, still report the other as 0? Omni shows both.
  // Prefer requiring both eventually; allow partial with the constrained axis.
  const minLengthIn = round(minLength, 4);
  const minHeightIn = round(minHeight, 4);

  return {
    minLengthIn,
    minHeightIn,
    minLengthMm: round(minLengthIn * 25.4, 2),
    minHeightMm: round(minHeightIn * 25.4, 2),
    interpretation: `Minimum internal dimensions ${minLengthIn || '—'} in (W) × ${minHeightIn || '—'} in (H) per NEC 2020 314.28.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
