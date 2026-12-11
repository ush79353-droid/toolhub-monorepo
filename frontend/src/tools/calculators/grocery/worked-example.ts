/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly grocery budget from income',
  inputs: {
    monthlyIncome: 100000,
    budgetPercentage: 15,
  },
  outputs: {
    monthlyBudgetTarget: 15000,
  },
  prose:
    'At a monthly income of 100000 with a 15% grocery budget, the monthly target is 15000.',
} as const;
