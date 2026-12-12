/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Price rise with falling quantity (elastic demand)',
  inputs: {
    initialPrice: 50,
    initialQuantity: 200,
    finalPrice: 60,
    finalQuantity: 150,
  },
  outputs: {
    priceElasticity: -1.5714285714285714,
    display: '-1.5714',
    classification: 'elastic' as const,
    initialRevenue: 10000,
    finalRevenue: 9000,
    revenueIncreasePercent: -10,
  },
  prose:
    'When price rises from 50 to 60 and quantity falls from 200 to 150, midpoint PED is −1.5714 (elastic); revenue falls 10% from 10,000 to 9,000.',
} as const;
