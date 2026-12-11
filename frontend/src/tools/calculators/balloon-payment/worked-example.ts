/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200k loan with 5-year balloon on 20-year amort',
  inputs: {
    loanAmount: 200000,
    annualInterestRatePercent: 7,
    amortYears: 20,
    amortMonths: 0,
    balloonAfter: 5,
    balloonAfterUnit: 'yrs' as const,
    compoundingMethod: 'monthly' as const,
  },
  outputs: {
    monthlyPayment: 1550.5978712377462,
    balloonPayment: 172513.2510315013,
    totalMonthlyPayments: 93035.87227426477,
    totalRepayment: 265549.1233057661,
    totalInterest: 65549.12330576609,
    balloonAfterMonths: 60,
    amortMonthsTotal: 240,
  },
  prose:
    'A 200,000 loan at 7% monthly compounding amortized over 20 years with a balloon after 5 years has a monthly payment of about 1,550.60 and a balloon payment of about 172,513.25.',
} as const;
