/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gross to net at 10% tax',
  inputs: {
    grossAmount: 100,
    taxRatePercent: 10,
  },
  outputs: {
    grossAmount: 100,
    netAmount: 90,
    taxAmount: 10,
  },
  prose:
    'A gross amount of 100 with a 10% tax rate yields tax of 10 and a net amount of 90.',
} as const;
