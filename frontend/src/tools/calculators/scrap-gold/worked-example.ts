/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 g of 18K scrap at $39/g',
  inputs: {
    weight: 120,
    weightUnit: 'g' as const,
    karat: 18,
    purityPercent: 75,
    pureGoldUnit: 'g' as const,
    pricePerUnit: 39,
    priceUnit: 'g' as const,
    currency: 'USD' as const,
  },
  outputs: {
    weight: 120,
    weightUnit: 'g' as const,
    weightInGrams: 120,
    karat: 18,
    purityPercent: 75,
    pureGoldWeightInGrams: 90,
    pureGoldWeight: 90,
    pureGoldUnit: 'g' as const,
    pricePerUnit: 39,
    priceUnit: 'g' as const,
    pricePerGram: 39,
    totalValue: 3510,
    currency: 'USD' as const,
    summaryText:
      '120 g of 18K (75%) scrap contains about 90 g of pure gold, valued at $3,510.00.',
  },
  prose:
    '120 g of 18K (75%) scrap contains about 90 g of pure gold, valued at $3,510.00 at $39 per gram.',
} as const;
