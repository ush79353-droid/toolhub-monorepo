/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard gift of equity from market value and sales price',
  inputs: {
    marketValue: 600000,
    salesPrice: 500000,
  },
  outputs: {
    giftOfEquity: 100000,
  },
  prose:
    'A home with a market value of 600000 sold for 500000 includes a gift of equity of 100000.',
} as const;
