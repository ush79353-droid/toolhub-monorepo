/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Commission on a $200,000 sale at 3%',
  inputs: {
    salesPrice: 200000,
    commissionRate: 3,
  },
  outputs: {
    commission: 6000,
    display: '6,000.00',
  },
  prose:
    'A sales price of $200,000 at a 3% commission rate yields a commission of $6,000.00.',
} as const;
