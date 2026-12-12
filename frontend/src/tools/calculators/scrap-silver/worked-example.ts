/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 g sterling (.925) at $0.85/g',
  inputs: {
    weight: 100,
    weightUnit: 'g' as const,
    purityPreset: 'sterling-925' as const,
    purityPercent: 92.5,
    pureSilverUnit: 'g' as const,
    pricePerUnit: 0.85,
    priceUnit: 'g' as const,
    dealerDiscountPercent: 0,
    refiningFee: 0,
    transactionFee: 0,
    currency: 'USD' as const,
  },
  outputs: {
    weight: 100,
    weightUnit: 'g' as const,
    weightInGrams: 100,
    purityPreset: 'sterling-925' as const,
    purityPercent: 92.5,
    purityFraction: 0.925,
    pureSilverWeightInGrams: 92.5,
    pureSilverWeight: 92.5,
    pureSilverUnit: 'g' as const,
    pricePerUnit: 0.85,
    priceUnit: 'g' as const,
    pricePerGram: 0.85,
    silverValue: 78.63,
    dealerDiscountPercent: 0,
    dealerDiscountAmount: 0,
    refiningFee: 0,
    transactionFee: 0,
    totalFees: 0,
    estimatedSellingValue: 78.63,
    currency: 'USD' as const,
    summaryText:
      '100 g of 92.5% silver contains about 92.5 g of pure silver, melt value $78.63.',
  },
  prose:
    '100 g of 92.5% sterling silver contains about 92.5 g of pure silver, melt value $78.63 at $0.85 per gram.',
} as const;
