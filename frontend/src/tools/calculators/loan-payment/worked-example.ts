/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly amortizing loan payment',
  inputs: {
    principal: 10000,
    annualRatePercent: 5,
    termYears: 5,
    termMonths: 0,
    paymentFrequency: 'monthly' as const,
  },
  outputs: {
    numberOfInstallments: 60,
    periodicInterestRate: 0.004166666666666667,
    periodicInterestRatePercent: 0.4166666666666667,
    periodicPayment: 188.7123364401093,
    loanPaymentTotal: 11322.740186406558,
  },
  prose:
    'A principal of 10000 at 5% APR over 5 years with monthly payments requires 60 installments of 188.7123364401093 each, for a loan payment total of 11322.740186406558.',
} as const;
