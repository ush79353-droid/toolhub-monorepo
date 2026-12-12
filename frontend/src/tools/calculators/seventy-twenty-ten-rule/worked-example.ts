/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '70/20/10 budget from monthly after-tax income',
  inputs: {
    frequency: 'monthly' as const,
    income: 100000,
    needsSpending: 0,
    savingsSpending: 0,
    lifestyleSpending: 0,
    customPercents: false,
    needsPercent: 70,
    savingsPercent: 20,
    lifestylePercent: 10,
    currency: 'PKR' as const,
  },
  outputs: {
    income: 100000,
    monthlyIncome: 100000,
    annualIncome: 1200000,
    needsBudget: 70000,
    savingsBudget: 20000,
    lifestyleBudget: 10000,
    totalSpending: 0,
    unallocated: 100000,
    overspending: 0,
  },
  prose:
    'With 100000 monthly after-tax income under the standard 70/20/10 split, needs get 70000, savings and debt 20000, and lifestyle 10000.',
} as const;
