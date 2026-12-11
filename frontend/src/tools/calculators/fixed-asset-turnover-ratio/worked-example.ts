/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed asset turnover from period balances and revenue',
  inputs: {
    startingFixedAssets: 15000000,
    finalFixedAssets: 18000000,
    revenue: 7500000,
  },
  outputs: {
    averageFixedAssets: 16500000,
    fixedAssetTurnover: 0.45454545454545453,
    fixedAssetIntensity: 2.2,
    fatDisplay: '0.4545',
  },
  prose:
    'With starting fixed assets of 15000000, final fixed assets of 18000000, and revenue of 7500000, average fixed assets are 16500000 and fixed asset turnover is 0.4545×.',
} as const;
