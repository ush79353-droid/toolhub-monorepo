/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Net cost with VAT and margin',
  inputs: {
    vatPercent: 20,
    netCost: 100,
    grossCost: null,
    marginPercent: 25,
    markupPercent: null,
    netPrice: null,
    grossPrice: null,
    profit: null,
    driver: 'margin' as const,
    pricingPin: 'margin' as const,
  },
  outputs: {
    vatPercent: 20,
    netCost: 100,
    grossCost: 120,
    marginPercent: 25.000000000000007,
    markupPercent: 33.33333333333334,
    netPrice: 133.33333333333334,
    grossPrice: 160,
    profit: 33.33333333333334,
  },
  prose:
    'A net cost of 100 with 20% VAT and a 25% margin gives a net price of 133.33333333333334, gross price of 160, markup of 33.33333333333334%, and profit of 33.33333333333334.',
} as const;
