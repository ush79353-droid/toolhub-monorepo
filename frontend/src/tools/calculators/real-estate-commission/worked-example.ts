/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2% commission on 10,000,000 sale',
  inputs: {
    housePrice: 10000000,
    commissionPercent: 2,
  },
  outputs: {
    commissionAmount: 200000,
    ownerReceives: 9800000,
  },
  prose:
    'On a 10000000 sale price at 2% commission, the commission is 200000 and the owner receives 9800000.',
} as const;
