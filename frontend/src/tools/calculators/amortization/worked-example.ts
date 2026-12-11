/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard $10,000 loan over 10 years at 12.5%',
  inputs: {
    loanAmount: 10000,
    termYears: 10,
    termMonths: 0,
    interestRate: 12.5,
    compoundingFrequency: 'monthly',
    paymentFrequency: 'monthly',
    extraPayment: 0,
    recurringExtraStartPeriod: 1,
    recurringExtraEndPeriod: null,
    oneTimeExtraAmount: 0,
    oneTimeExtraPeriod: 1,
    startDate: '2026-01-01',
    currency: 'USD',
  },
  outputs: {
    regularPayment: 146.38,
    scheduledPaymentsCount: 120,
    actualPaymentsCount: 120,
    paymentsSaved: 0,
    totalInterestPaid: 7564.76,
    totalAmountPaid: 17564.76,
    payoffDate: '2036-01-01',
    principalRatioPercent: 56.9,
    interestRatioPercent: 43.1,
  },
  prose:
    'A $10,000 loan at 12.5% nominal interest amortized monthly over 10 years has a regular payment of $146.38 for 120 payments, with total interest of $7,564.76 and payoff on 2036-01-01.',
} as const;
