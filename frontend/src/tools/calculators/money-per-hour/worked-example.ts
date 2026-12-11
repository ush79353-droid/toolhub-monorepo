/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly rate from annual salary at 40 hours/week',
  inputs: {
    hoursPerWeek: 40,
    sourceField: 'annual' as const,
    sourceAmount: 1_040_000,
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
    'An annual salary of 1,040,000 at 40 hours per week (2,080 annual hours) equals 500 per hour, 4,000 per day, 20,000 per week, 40,000 biweekly, and 86,666.66666666667 per month.',
} as const;
