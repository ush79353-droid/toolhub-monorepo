/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly 500 at 40 hours per week',
  inputs: {
    hoursPerWeek: 40,
    sourceField: 'hourly' as const,
    sourceAmount: 500,
  },
  outputs: {
    annualHours: 2080,
    hourly: 500,
    perSecond: 0.1388888888888889,
    perMinute: 8.333333333333334,
    daily: 4000,
    weekly: 20000,
    biweekly: 40000,
    monthly: 86666.66666666667,
    annual: 1040000,
  },
  prose:
    'At 500 per hour over 40 hours per week, weekly pay is 20,000, monthly about 86,666.67, and annual 1,040,000.',
} as const;