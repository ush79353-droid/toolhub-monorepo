/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US example weekly unpaid hours at default outsourcing rates',
  inputs: {
    countryId: 'US',
    income: 0,
    incomeFrequency: 'hourly' as const,
    outsourcingBudget: 0,
    familySharedHours: 0,
    activityHours: {
      'meal-preparation': 10,
      cleaning: 5,
      laundry: 4,
      'child-care': 15,
      gardening: 2,
    },
  },
  outputs: {
    totalWeeklyHours: 36,
    weeklyReplacementCost: 600,
    monthlyReplacementCost: 2600,
    annualReplacementCost: 31200,
    averageOutsourcingRate: 16.67,
  },
  prose:
    'With 36 hours per week of unpaid work at the illustrated US outsourcing rates, weekly replacement value is $600 ($2,600 per month or $31,200 per year), averaging $16.67 per hour.',
} as const;