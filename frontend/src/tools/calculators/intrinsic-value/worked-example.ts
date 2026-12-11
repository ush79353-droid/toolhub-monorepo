/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Graham intrinsic value from EPS and growth',
  inputs: {
    earningsPerShare: 5,
    expectedGrowthRate: 6,
    corporateBondYield: 4.4,
  },
  outputs: {
    intrinsicValue: 102.5,
  },
  prose:
    'With EPS of 5, expected growth of 6%, and a corporate bond yield of 4.4%, the Graham intrinsic value is 102.5.',
} as const;
