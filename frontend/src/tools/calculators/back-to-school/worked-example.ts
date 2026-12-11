/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Over-budget single supplies kit',
  inputs: {
    plannedBudget: 10000,
    currency: 'PKR' as const,
    numberOfStudents: 1,
    currentSavings: 0,
    schoolStartDate: null,
    items: [
      {
        id: 'a',
        name: 'Kit',
        category: 'supplies' as const,
        quantity: 1,
        unitPrice: 12000,
        discountPercent: 0,
        fixedDiscount: 0,
        purchased: false,
        frequency: 'one-time' as const,
        periods: 1,
      },
    ],
  },
  outputs: {
    totalCost: 12000,
    remainingBudget: -2000,
    overBudgetAmount: 2000,
    utilizationPercent: 120,
    costPerStudent: 12000,
    budgetStatus: 'over',
    statusMessage: 'Your spending exceeds your budget by PKR\u00a02,000.00.',
  },
  prose:
    'With a PKR 10,000 budget and a PKR 12,000 supplies kit for one student, total cost is 12,000 — over budget by 2,000 (120% utilization).',
} as const;
