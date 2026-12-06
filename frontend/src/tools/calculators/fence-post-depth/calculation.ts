/**
 * Fence Post Depth (Omni).
 * depth = height × ratio (default ratio 0.33 = 1/3 minimum)
 * postLength = height + depth = height × (1 + ratio)
 *
 * Example: 6 ft height → depth ≈ 1.98 ft, length ≈ 7.98 ft @ ratio 0.33
 */

import type { FencePostDepthResult } from './types';

export const DEFAULT_RATIO = 0.33;

export const SOURCE_NOTE =
  'Omni fence post depth: depth=height×ratio; length=height×(1+ratio); default ratio 0.33.';

export const DISCLAIMER =
  'Educational estimate only. Not a code-compliant footing design; soil and wind matter.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFencePostDepth(input: {
  heightM: number;
  ratio: number;
}): FencePostDepthResult {
  if (!(input.heightM > 0)) {
    throw new Error('Fence height must be positive');
  }
  if (!(input.ratio > 0)) {
    throw new Error('Depth-to-height ratio must be positive');
  }
  const depthM = input.heightM * input.ratio;
  const postLengthM = input.heightM * (1 + input.ratio);
  return {
    depthM: round(depthM, 4),
    postLengthM: round(postLengthM, 4),
    ratioUsed: input.ratio,
    interpretation: `Bury ${round(depthM, 2)} m; buy posts about ${round(postLengthM, 2)} m long (ratio ${input.ratio}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
