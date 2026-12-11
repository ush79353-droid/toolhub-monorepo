/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Financial leverage from assets and equity',
  inputs: {
    currentAssets: 300000,
    nonCurrentAssets: 1000000,
    totalEquity: 500000,
  },
  outputs: {
    totalAssets: 1300000,
    financialLeverage: 2.6,
    totalLiabilities: 800000,
    equityRatio: 38.46153846153847,
    liabilitiesToEquity: 1.6,
  },
  prose:
    'With current assets of 300,000, non-current assets of 1,000,000, and equity of 500,000, total assets are 1,300,000 and financial leverage is 2.6× (liabilities 800,000).',
} as const;
