/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-rate RV loan over 12 months',
  inputs: {
    rvPrice: 12000,
    downPayment: 0,
    annualRatePercent: 0,
    termYears: 1,
    termMonths: 0,
  },
  outputs: {
    paymentCount: 12,
    loanAmount: 12000,
    monthlyPayment: 1000,
    totalPaid: 12000,
    costOfLoan: 0,
  },
  prose:
    'A $12,000 RV with no down payment, 0% APR, and a 1-year term finances $12,000 over 12 payments of $1,000 with no loan cost.',
} as const;
