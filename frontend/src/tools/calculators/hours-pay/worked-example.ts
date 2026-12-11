/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Daily pay to other periods',
  inputs: {
    sourceField: 'daily' as const,
    sourceAmount: 4000,
    hoursPerDay: 8,
    daysPerWeek: 5,
    weeksPerYear: 52,
  },
  outputs: {
    daily: 4000,
    weekly: 20000,
    monthly: 86666.66666666667,
    annual: 1040000,
    hourly: 500,
  },
  prose:
    'A daily rate of 4,000 for 8 hours/day, 5 days/week, and 52 weeks/year is 500 hourly, 20,000 weekly, 86,666.66666666667 monthly, and 1,040,000 annually.',
} as const;
