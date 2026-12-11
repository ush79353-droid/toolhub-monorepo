/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cumulative return from three period returns',
  inputs: {
    periodReturnsDecimal: [0.1, -0.02, 0.15],
  },
  outputs: {
    cumulativeReturnDecimal: 0.23970000000000002,
  },
  prose:
    'Period returns of 10%, −2%, and 15% compound to a cumulative return of 23.97%.',
} as const;
