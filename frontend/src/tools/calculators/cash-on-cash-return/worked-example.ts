/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$24,000 cash flow on $80,000 investment',
  inputs: {
    annualCashFlow: 24000,
    totalCashInvestment: 80000,
  },
  outputs: {
    cashOnCashReturnPercent: 30,
    display: '30.00',
  },
  prose:
    'An annual cash flow of $24,000 on an $80,000 cash investment yields a cash-on-cash return of 30%.',
} as const;
