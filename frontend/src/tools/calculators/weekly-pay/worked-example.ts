/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '18 hourly wage on a 40-hour week',
  inputs: {
    source: 'hourly' as const,
    amount: 18,
    schedule: {
      hoursPerDay: 8,
      daysPerWeek: 5,
      paidWeeksPerYear: 52,
    },
  },
  outputs: {
    weekly: 720,
    monthly: 3120,
    annual: 37440,
    hoursPerWeek: 40,
  },
  prose:
    'An 18 hourly rate with 8 hours per day and 5 days per week (40 hours weekly) equals 720 per week, 3,120 per month, and 37,440 per year.',
} as const;