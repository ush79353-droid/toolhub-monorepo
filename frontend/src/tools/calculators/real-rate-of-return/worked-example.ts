/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Real return after inflation (Fisher)',
  inputs: {
    nominalRatePercent: 8,
    inflationRatePercent: 3,
  },
  outputs: {
    realRatePercent: 4.854368932038833,
    formattedRealRate: '4.8544',
  },
  prose:
    'A nominal return of 8% with 3% inflation gives a real rate of return of 4.8544%.',
} as const;
