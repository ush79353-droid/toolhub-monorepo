/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '225 g sterling (.925) at $0.90/g',
  inputs: {
    weight: 225,
    weightUnit: 'g' as const,
    purityPreset: 'sterling-925' as const,
    purityPercent: 92.5,
    pureSilverUnit: 'g' as const,
    pricePerUnit: 0.9,
    priceUnit: 'g' as const,
    currency: 'USD' as const,
    alloyOpen: false,
    otherMetalType: 'copper' as const,
    otherMetalLabel: '',
    deriveOtherFromRemainder: true,
    otherMetalWeight: null,
    otherMetalWeightUnit: 'g' as const,
    otherMetalPrice: null,
    otherMetalPriceUnit: 'g' as const,
  },
  outputs: {
    weightInGrams: 225,
    pureSilverWeightInGrams: 208.125,
    pureSilverWeight: 208.125,
    pricePerGram: 0.9,
    silverMeltValue: 187.31,
    summaryText:
      '225 g at 92.5% contains about 208.125 g of pure silver, melt value $187.31.',
  },
  prose:
    '225 g of 92.5% sterling silver contains about 208.125 g of pure silver, melt value $187.31 at $0.90 per gram.',
} as const;
