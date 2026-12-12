/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROA from net income and total assets',
  inputs: {
    netIncome: 150000,
    totalAssets: 1000000,
  },
  outputs: {
    roaPercentage: 15,
    profitPerAssetUnit: 0.15,
  },
  prose:
    'With net income of 150,000 and total assets of 1,000,000, ROA is 15% (0.15 of profit per asset unit).',
} as const;
