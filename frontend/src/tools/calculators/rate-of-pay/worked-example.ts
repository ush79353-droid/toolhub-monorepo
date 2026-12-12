/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly 500 at 40 hours/week',
  inputs: {
    hoursPerWeek: 40,
    sourceField: 'hourly' as const,
    sourceAmount: 500,
  },
  outputs: {
    annualHours: 2080,
    hourly: 500,
    daily: 4000,
    weekly: 20000,
    biweekly: 40000,
    monthly: 86666.66666666667,
    annual: 1040000,
  },
  prose:
    'At 500 per hour and 40 hours per week, pay is 4000 daily, 20000 weekly, 40000 biweekly, about 86666.67 monthly, and 1040000 annually (2080 hours/year).',
} as const;
