/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 payday loan with 150 finance charge over 14 days',
  inputs: {
    loanAmount: 1000,
    financeCharge: 150,
    loanTermDays: 14,
  },
  outputs: {
    aprPercent: 391.07142857142856,
    aprAmount: 3910.714285714286,
    totalDebt: 1150,
  },
  prose:
    'A 1000 payday loan with a 150 finance charge over 14 days has a simple APR of about 391.071429% and total debt of 1150.',
} as const;
