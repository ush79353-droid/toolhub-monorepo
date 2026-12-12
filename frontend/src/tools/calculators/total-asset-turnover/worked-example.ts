/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha $10M revenue on $9M average assets',
  inputs: {
    beginningAssets: 8_000_000,
    endingAssets: 10_000_000,
    revenue: 10_000_000,
  },
  outputs: {
    averageAssets: 9_000_000,
    totalAssetTurnover: 1.1111111111111112,
  },
  prose:
    'With beginning assets of $8,000,000, ending assets of $10,000,000 (average $9,000,000), and revenue of $10,000,000, total asset turnover is 1.1111111111111112×.',
} as const;
