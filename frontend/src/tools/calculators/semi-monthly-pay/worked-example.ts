/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly wage to semi-monthly pay',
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
    semiMonthly: 43333.333333333336,
  },
  prose:
    'An hourly wage of 500 at 40 hours/week and 5 days/week equals a semi-monthly pay of 43333.333333333336.',
} as const;
