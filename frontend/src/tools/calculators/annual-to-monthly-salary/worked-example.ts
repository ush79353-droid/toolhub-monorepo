/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual salary broken into monthly and hourly',
  inputs: {
    annualSalary: 1040000,
    hoursPerWeek: 40,
  },
  outputs: {
    annualHours: 2080,
    monthly: 86666.66666666667,
    weekly: 20000,
    daily: 4000,
    hourly: 500,
    annual: 1040000,
  },
  prose:
    'An annual salary of 1,040,000 at 40 hours a week is about 86,666.67 per month, 20,000 per week, 4,000 per day, and 500 per hour.',
} as const;
