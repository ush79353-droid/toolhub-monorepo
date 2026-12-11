/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25,000 boat loan at 6.5% for 5 years',
  inputs: {
    principal: 25000,
    annualRatePercent: 6.5,
    paymentCount: 60,
  },
  outputs: {
    monthlyPayment: 489.15370546821663,
    totalInterest: 4349.2223280929975,
  },
  prose:
    'A 25,000 principal boat loan at 6.5% APR over 60 monthly payments has a monthly payment of 489.15370546821663 and total interest of 4349.2223280929975.',
} as const;
