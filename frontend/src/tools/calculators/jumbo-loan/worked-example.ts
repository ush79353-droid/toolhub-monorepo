/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Jumbo loan monthly payment over 30 years',
  inputs: {
    propertyPrice: 750000,
    downPaymentPercent: 20,
    annualRatePercent: 6.5,
    termYears: 30,
    termMonths: 0,
    firstDay: '2026-01-01',
  },
  outputs: {
    downPayment: 150000,
    jumboLoanAmount: 600000,
    paymentCount: 360,
    monthlyPayment: 3792.4081409577916,
    payoffDate: '2056-01-01',
  },
  prose:
    'A 750000 property with 20% down at 6.5% for 30 years starting 2026-01-01 has a 600000 jumbo loan and a monthly payment of 3792.4081409577916, paying off on 2056-01-01.',
} as const;
