/**
 * Door header size chart (estimate-only).
 *
 * Nominal 4×N depth → max rough-opening span = N × 12 inches:
 * 4x4→48", 4x6→72", 4x8→96", 4x10→120", 4x12→144"
 *
 * Reverse: smallest chart size with span ≥ opening.
 * Educational estimate — not engineered header design.
 */

import type {
  HeaderSizeKey,
  LengthUnit,
  DoorHeaderResult,
} from './types';

export const SOURCE_NOTE =
  'Chart: max span (in) = nominal header depth (in) × 12 for 4×N sizes.';

export const DISCLAIMER =
  'Estimate only. Real load-bearing header design depends on loads, species, grade, supports, and local code — use qualified review.';

export const HEADER_CHART: Record<HeaderSizeKey, number> = {
  '4x4': 48,
  '4x6': 72,
  '4x8': 96,
  '4x10': 120,
  '4x12': 144,
};

export const HEADER_ORDER: HeaderSizeKey[] = [
  '4x4',
  '4x6',
  '4x8',
  '4x10',
  '4x12',
];

export function inchesTo(unit: LengthUnit, inches: number): number {
  if (unit === 'in') return inches;
  if (unit === 'ft') return inches / 12;
  // 48 in × 0.0254 = 1.2192 m exactly when rounded to 4 dp
  return Math.round(inches * 0.0254 * 1e6) / 1e6;
}

export function toInches(unit: LengthUnit, value: number): number {
  if (unit === 'in') return value;
  if (unit === 'ft') return value * 12;
  return value / 0.0254;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function maxSpanForSize(
  size: HeaderSizeKey,
  spanUnit: LengthUnit,
): DoorHeaderResult {
  const maxSpanIn = HEADER_CHART[size];
  const maxSpanDisplay = round(inchesTo(spanUnit, maxSpanIn), 4);
  return {
    maxSpanIn,
    maxSpanDisplay,
    spanUnit,
    recommendedSize: size,
    interpretation: `Nominal ${size} supports about ${maxSpanDisplay} ${spanUnit} maximum rough opening (chart).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function recommendSizeForOpening(
  openingIn: number,
  spanUnit: LengthUnit,
): DoorHeaderResult {
  if (!(openingIn > 0)) throw new Error('Rough opening must be positive');
  const recommended =
    HEADER_ORDER.find((size) => HEADER_CHART[size] >= openingIn) ?? null;
  if (!recommended) {
    return {
      maxSpanIn: HEADER_CHART['4x12'],
      maxSpanDisplay: round(inchesTo(spanUnit, HEADER_CHART['4x12']), 4),
      spanUnit,
      recommendedSize: null,
      interpretation: `Opening exceeds the largest chart size (4x12 / ${HEADER_CHART['4x12']} in). No supported size in this table.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }
  return {
    ...maxSpanForSize(recommended, spanUnit),
    interpretation: `Smallest chart size for ${round(openingIn, 2)} in opening: ${recommended} (max ${HEADER_CHART[recommended]} in).`,
  };
}
