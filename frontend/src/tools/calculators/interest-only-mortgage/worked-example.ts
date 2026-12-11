/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Interest-only mortgage payment',
  inputs: {
    loanAmount: 350000,
    annualInterestRatePercent: 4,
    paymentFrequency: 'monthly' as const,
    periodYears: 10,
  },
  outputs: {
    periodicPayment: 1166.6666666666667,
    totalInterestPaid: 140000,
    formattedPeriodicPayment: '1,166.67',
    formattedTotalInterestPaid: '140,000.00',
  },
  prose:
    'A $350,000 interest-only loan at 4% has a monthly payment of $1,166.67, and over 10 years the total interest paid is $140,000.00.',
} as const;
