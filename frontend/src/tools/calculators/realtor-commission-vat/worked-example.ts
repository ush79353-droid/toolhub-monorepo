/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Realtor commission with VAT',
  inputs: {
    housePrice: 100000,
    commissionPercent: 5,
    vatRatePercent: 20,
  },
  outputs: {
    netCommission: 5000,
    vatAmount: 1000,
    commissionGross: 6000,
    ownerReceives: 94000,
  },
  prose:
    'On a house price of 100,000 with 5% commission and 20% VAT, net commission is 5,000, VAT is 1,000, gross commission is 6,000, and the owner receives 94,000.',
} as const;
