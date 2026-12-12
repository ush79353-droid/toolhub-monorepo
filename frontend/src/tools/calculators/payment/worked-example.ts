/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10000 loan at 6% over 2 years',
  inputs: {
    mode: 'fixed-term' as const,
    principal: 10000,
    annualRatePercent: 6,
    loanTermYears: 2,
    fixedMonthlyPayment: 0,
  },
  outputs: {
    monthlyPayment: 443.2061025275781,
    numberOfPayments: 24,
    totalRepayment: 10636.946460661642,
    totalInterest: 636.9464606616442,
    termYearsDisplay: 2,
  },
  prose:
    'A 10000 loan at 6% annual interest over 2 years (24 payments) has a monthly payment of about 443.206103, totaling 10636.946461 with 636.946461 in interest.',
} as const;
