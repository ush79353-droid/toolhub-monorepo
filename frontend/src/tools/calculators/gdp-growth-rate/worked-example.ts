/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GDP growth from current and previous levels',
  inputs: {
    currentGDP: 21,
    previousGDP: 20,
  },
  outputs: {
    growthPercent: 5,
  },
  prose:
    'When current GDP is 21 and previous GDP is 20, the GDP growth rate is 5%.',
} as const;
