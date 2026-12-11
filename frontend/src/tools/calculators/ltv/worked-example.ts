/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LTV from purchase price and down payment',
  inputs: {
    purchasePrice: 100000,
    downPayment: 20000,
    loanAmount: null,
    ltvPercent: null,
    driver: 'downPayment' as const,
  },
  outputs: {
    purchasePrice: 100000,
    downPayment: 20000,
    loanAmount: 80000,
    ltvPercent: 80,
  },
  prose:
    'A purchase price of 100000 with a down payment of 20000 leaves a loan of 80000 and an LTV of 80%.',
} as const;
