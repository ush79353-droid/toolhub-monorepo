/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GST on a net price of 100 at 10%',
  inputs: {
    netPrice: 100,
    gstPercent: 10,
  },
  outputs: {
    netPrice: 100,
    grossPrice: 110,
    taxAmount: 10,
  },
  prose:
    'A net price of 100 at 10% GST gives tax of 10 and a gross price of 110.',
} as const;
