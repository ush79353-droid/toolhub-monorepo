/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard monthly amortized loan',
  inputs: {
    loanMode: 'amortized' as const,
    loanAmount: 25000,
    annualInterestRate: 6,
    loanTermValue: 5,
    loanTermUnit: 'years' as const,
    paymentFrequency: 'monthly' as const,
    interestOnlyValue: 1,
    interestOnlyUnit: 'years' as const,
    originationFeeValue: 0,
    originationFeeMode: 'amount' as const,
    feeInclusion: 'upfront' as const,
    extraPaymentAmount: 0,
    extraPaymentFrequency: 'every-payment' as const,
    oneTimeExtraAmount: 0,
    oneTimeExtraPeriod: 1,
    startDate: '2026-01-15',
    currency: 'USD',
  },
  outputs: {
    regularPayment: 483.32,
    actualPaymentsCount: 60,
    totalInterest: 3999.23,
    totalPaid: 28999.23,
    remainingBalanceAtEnd: 0,
    payoffDate: '2031-01-15',
  },
  prose:
    'A $25,000 loan at 6% APR for 5 years has a monthly payment of $483.32, total interest of $3,999.23, and pays off on 2031-01-15.',
} as const;
