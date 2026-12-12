/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200,000 at 4.5% for 30 years',
  inputs: {
    principal: 200_000,
    annualRatePercent: 4.5,
    term: 30,
    termUnit: 'yrs' as const,
  },
  outputs: {
    paymentCount: 360,
    monthlyPayment: 1013.3706196517716,
    formattedMonthlyPayment: '1,013.37',
  },
  prose:
    'A 200,000 loan at 4.5% APR over 30 years (360 payments) has a monthly payment of 1,013.37.',
} as const;
