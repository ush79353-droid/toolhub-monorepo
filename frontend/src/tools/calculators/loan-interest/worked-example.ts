/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fixed-rate amortizing loan interest',
  inputs: {
    principal: 10000,
    annualRatePercent: 5,
    termYears: 5,
    paymentFrequency: 'monthly' as const,
    compoundingFrequency: 'monthly' as const,
  },
  outputs: {
    principal: 10000,
    periodicPayment: 188.7123364401093,
    paymentCount: 60,
    totalPayment: 11322.740186406558,
    totalInterest: 1322.74018640656,
    paymentLabel: 'Monthly payment',
    paymentsPerYear: 12,
  },
  prose:
    'A principal of 10000 at 5% APR over 5 years with monthly payment and monthly compounding has a monthly payment of 188.7123364401093, 60 payments totaling 11322.740186406558, and total interest of 1322.74018640656.',
} as const;
