/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly wage across pay periods',
  inputs: {
    hourlyWage: 500,
    hoursPerWeek: 40,
  },
  outputs: {
    perSecond: 0.1388888888888889,
    perMinute: 8.333333333333334,
    daily: 4000,
    weekly: 20000,
    biweekly: 40000,
    monthly: 86666.66666666667,
    annual: 1040000,
  },
  prose:
    'At 500 per hour for 40 hours per week, pay is 0.1388888888888889 per second, 8.333333333333334 per minute, 4,000 daily, 20,000 weekly, 40,000 biweekly, 86,666.66666666667 monthly, and 1,040,000 annually.',
} as const;
