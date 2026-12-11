/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Net 100 with 20% tax of net',
  inputs: {
    net: 100,
    rateFromNet: 20,
  },
  outputs: {
    net: 100,
    gross: 120,
    tax: 20,
    rateFromNet: 20,
    rateFromGross: 16.666666666666664,
  },
  prose:
    'A net of 100 with a 20% tax of net yields tax of 20, gross of 120, and a tax-of-gross rate of about 16.666667%.',
} as const;
