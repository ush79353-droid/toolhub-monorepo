/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$10,000 at 10% over 60 months',
  inputs: {
    principal: 10000,
    annualRatePercent: 10,
    periods: 60,
  },
  outputs: {
    periodicRate: 0.008333333333333333,
    payment: 212.47044711268333,
    numberOfPayments: 60,
    totalRepayment: 12748.226826760949,
    totalInterest: 2748.2268267609525,
    paymentDisplay: '212.47',
    totalRepaymentDisplay: '12,748.23',
    totalInterestDisplay: '2,748.23',
  },
  prose:
    'A principal of 10000 at 10% annual interest over 60 monthly payments has a payment of about 212.47, total repayment of about 12,748.23, and total interest of about 2,748.23.',
} as const;
