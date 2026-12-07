/**
 * Roof shingle takeoff (Omni).
 * footprint = L×W; multiplier = √(1+(n/12)²) for n:12
 * roof area = footprint × multiplier
 * 1 square = 100 ft² = 9.290304 m²
 * bundles = ceil(roofArea / coverage); shingles = bundles × size
 * Source: https://www.omnicalculator.com/construction/roof-shingle
 */

import type { RoofShingleResult } from './types';

export const SQ_M_PER_SQUARE = 9.290304;
export const DEFAULT_PITCH_X12 = 2;
export const DEFAULT_BUNDLE_COVERAGE_M2 = 2.3;
export const DEFAULT_BUNDLE_SIZE = 29;

export const SOURCE_NOTE =
  'Omni roof shingle: area=footprint×√(1+(n/12)²); squares=area/9.290304 m².';

export const DISCLAIMER =
  'Educational shingle estimate. Add waste per manufacturer guidance.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function pitchMultiplierFromX12(x12: number): number {
  if (!(x12 >= 0)) throw new Error('Pitch x:12 must be non-negative.');
  return Math.sqrt(1 + (x12 / 12) ** 2);
}

export function pitchX12FromPercent(pct: number): number {
  return (pct / 100) * 12;
}

export function pitchX12FromDegrees(deg: number): number {
  if (!(deg > 0) || !(deg < 90)) {
    throw new Error('Pitch degrees must be between 0 and 90.');
  }
  return 12 * Math.tan((deg * Math.PI) / 180);
}

export function calculateRoofShingle(input: {
  lengthM: number;
  widthM: number;
  pitchX12: number;
  bundleCoverageM2: number;
  bundleSize: number;
}): RoofShingleResult {
  const { lengthM, widthM, pitchX12, bundleCoverageM2, bundleSize } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Roof length and width must be positive.');
  }
  if (!(bundleCoverageM2 > 0)) {
    throw new Error('Bundle coverage must be positive.');
  }
  if (!(bundleSize > 0) || !Number.isInteger(bundleSize)) {
    throw new Error('Bundle size must be a positive whole number.');
  }

  const footprintM2 = lengthM * widthM;
  const multiplier = pitchMultiplierFromX12(pitchX12);
  const roofAreaM2 = footprintM2 * multiplier;
  const roofSquares = roofAreaM2 / SQ_M_PER_SQUARE;
  const bundles = Math.ceil(roofAreaM2 / bundleCoverageM2 - 1e-12);
  const shingles = bundles * bundleSize;

  return {
    footprintM2: round(footprintM2, 6),
    multiplier: round(multiplier, 6),
    roofAreaM2: round(roofAreaM2, 6),
    roofSquares: round(roofSquares, 6),
    bundles,
    shingles,
    interpretation: `${round(roofAreaM2, 2)} m² (${round(roofSquares, 2)} sq) → ${bundles} bundles / ${shingles} shingles.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
