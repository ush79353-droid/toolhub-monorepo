/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wedding plan over a 100,000 budget',
  inputs: {
    plannedBudget: 100_000,
    guestCount: 100,
    brideGroom: [10_000, 5_000, 5_000, 5_000, 5_000],
    subcontractors: [5_000, 10_000, 5_000, 5_000],
    venueFood: [20_000, 0, 15_000, 5_000, 5_000, 5_000],
    ceremony: [2_000, 3_000],
    transport: [5_000, 5_000],
    customExpenses: [],
  },
  outputs: {
    totalWeddingCost: 120_000,
    costPerGuest: 1_200,
    budgetBalance: -20_000,
    balanceStatus: 'over' as const,
  },
  prose:
    'With a 100,000 planned budget and 100 guests, line items totaling 120,000 yield 1,200 per guest and a 20,000 over-budget balance.',
} as const;