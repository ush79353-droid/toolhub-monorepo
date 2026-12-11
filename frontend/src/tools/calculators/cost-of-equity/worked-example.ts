/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Dividend growth model with 4% growth',
  inputs: {
    dividendPerShare: 5,
    sharePrice: 100,
    growthRatePercent: 4,
  },
  outputs: {
    costOfEquityPercent: 9,
    formattedCostOfEquity: '9',
  },
  prose:
    'With an expected dividend of 5, share price 100, and growth rate 4%, the dividend-growth cost of equity is 9%.',
} as const;
