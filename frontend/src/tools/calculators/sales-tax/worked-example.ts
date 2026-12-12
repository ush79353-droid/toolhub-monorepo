/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sales tax from net price',
  inputs: {
    netPrice: 100,
    salesTaxPercent: 10,
  },
  outputs: {
    netPrice: 100,
    grossPrice: 110,
    taxAmount: 10,
  },
  prose:
    'A net price of 100 with a 10% sales tax yields a tax of 10 and a gross price of 110.',
} as const;
