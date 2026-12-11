/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly wage to annual salary',
  inputs: {
    hourlyWage: 500,
    hoursPerWeek: 40,
    daysPerWeek: 5,
  },
  outputs: {
    weekly: 20000,
    annual: 1040000,
    monthly: 86666.66666666667,
    daily: 4000,
    hourly: 500,
  },
  prose:
    'At 500 per hour for 40 hours over 5 days a week, weekly pay is 20,000, annual is 1,040,000, monthly is 86,666.66666666667, and daily is 4,000.',
} as const;
