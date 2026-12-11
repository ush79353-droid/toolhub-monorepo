/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Discrete doubling time at 1% growth',
  inputs: {
    rateDecimal: 0.01,
  },
  outputs: {
    doublingTime: 69.66071689357483,
  },
  prose:
    'At a discrete growth rate of 1% per period, the doubling time is about 69.660717 periods.',
} as const;
