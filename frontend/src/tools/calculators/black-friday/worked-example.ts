/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20% Black Friday discount on $100',
  inputs: {
    originalPrice: 100,
    discountPercentage: 20,
    applySalesTax: false,
    salesTaxRate: 0,
  },
  outputs: {
    originalPrice: 100,
    discountPercentage: 20,
    discountAmount: 20,
    discountedPrice: 80,
    salesTaxAmount: 0,
    finalPrice: 80,
    savingsPercentage: 20,
  },
  prose:
    'A $100 item with a 20% Black Friday discount and no sales tax costs $80 (saving $20).',
} as const;
