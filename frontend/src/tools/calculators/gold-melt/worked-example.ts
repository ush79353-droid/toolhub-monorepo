/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Custom 80% purity gold melt value',
  inputs: {
    karat: 'custom' as const,
    purityPercent: 80,
    weight: 10,
    weightUnit: 'g' as const,
    marketPrice: 100,
    marketPriceUnit: 'per-gram' as const,
    spreadPercent: 5,
    currency: 'USD' as const,
    bidPriceOverride: null,
    askPriceOverride: null,
  },
  outputs: {
    weightInGrams: 10,
    purityPercentage: 80,
    pureGoldWeight: 8,
    meltValue: 800,
    bidValue: 760,
    askValue: 840,
    summaryText:
      'Your 10 grams of 80% purity gold contain approximately 8 grams of pure gold. Based on your selected market price, the estimated melt value is $800.00.',
  },
  prose:
    '10 g of 80% purity gold at $100/g has an estimated melt value of $800.00 (bid $760, ask $840 with a 5% spread).',
} as const;
