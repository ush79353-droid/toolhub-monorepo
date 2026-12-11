/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly income from 500 hourly at 8×5×52',
  inputs: {
    sourceField: 'hourly' as const,
    sourceAmount: 500,
    hoursPerDay: 8,
    daysPerWeek: 5,
    weeksPerYear: 52,
  },
  outputs: {
    hourly: 500,
    daily: 4000,
    weekly: 20000,
    yearly: 1040000,
    monthly: 86666.66666666667,
  },
  prose:
    'At 500 per hour with 8 hours/day, 5 days/week, and 52 weeks/year, monthly income is 86,666.66666666667 (daily 4,000, weekly 20,000, yearly 1,040,000).',
} as const;
