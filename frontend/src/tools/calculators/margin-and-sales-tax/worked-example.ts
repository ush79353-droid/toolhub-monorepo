/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25% markup with 8% sales tax',
  inputs: {
    cost: 100,
    markupPercent: 25,
    salesTaxPercent: 8,
  },
  outputs: {
    netPrice: 125,
    profit: 25,
    marginPercent: 20,
    grossPrice: 135,
    salesTaxAmount: 10,
  },
  prose:
    'A cost of 100 with 25% markup and 8% sales tax yields a net price of 125, profit of 25 (20% margin), sales tax of 10, and a gross price of 135.',
} as const;
