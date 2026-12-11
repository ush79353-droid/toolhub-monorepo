/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Acquisition goodwill from purchase price',
  inputs: {
    purchasePrice: 1000000,
    fairValueOfAssets: 450000,
    fairValueOfLiabilities: 400000,
  },
  outputs: {
    netIdentifiableAssets: 50000,
    residual: 950000,
    goodwill: 950000,
  },
  prose:
    'A $1,000,000 purchase with $450,000 assets and $400,000 liabilities leaves $50,000 net identifiable assets and $950,000 of goodwill.',
} as const;
