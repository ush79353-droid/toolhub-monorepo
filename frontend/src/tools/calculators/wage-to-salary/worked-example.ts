/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly 500 at 40 hours per week',
  inputs: {
    sourceField: 'hourly' as const,
    sourceAmount: 500,
    hoursPerWeek: 40,
    daysPerWeek: 5,
  },
  outputs: {
    hourly: 500,
    daily: 4000,
    weekly: 20000,
    monthly: 86666.66666666667,
    yearly: 1040000,
  },
  prose:
    'An hourly wage of 500 over 40 hours per week equals 20,000 weekly, about 86,666.67 monthly, and 1,040,000 yearly salary.',
} as const;