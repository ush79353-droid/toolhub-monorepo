/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard P/B with preferred equity',
  inputs: {
    totalStockholderEquity: 500000,
    preferredEquity: 50000,
    commonSharesOutstanding: 10000,
    sharePrice: 90,
    goodwill: 0,
    otherIntangibleAssets: 0,
    includeTangible: false,
  },
  outputs: {
    commonBookEquity: 450000,
    bookValuePerShare: 45,
    priceToBookRatio: 2,
  },
  prose:
    'With total stockholder equity 500000, preferred equity 50000, 10000 common shares, and share price 90, book value per share is 45 and the price-to-book ratio is 2.',
} as const;
