/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hedge ratio for 500000 exposure',
  inputs: {
    totalExposure: 500000,
    hedgePosition: 400000,
  },
  outputs: {
    hedgeRatioPercent: 80,
    formattedHedgeRatio: '80',
  },
  prose:
    'A hedge position of 400000 against a total exposure of 500000 gives a hedge ratio of 80%.',
} as const;
