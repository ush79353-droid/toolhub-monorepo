/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minimum-variance hedge with ρ 0.9',
  inputs: {
    spotStdDev: 0.3,
    futuresStdDev: 0.2,
    correlation: 0.9,
  },
  outputs: {
    hedgeRatio: 1.35,
    formattedHedgeRatio: '1.35',
  },
  prose:
    'With spot σ 0.3, futures σ 0.2, and correlation 0.9, the minimum-variance optimal hedge ratio h* = ρ × (σs / σf) is 1.35.',
} as const;
