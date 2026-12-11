/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly wage converted across pay periods',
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
    monthly: 86666.66666666667,
    annual: 1040000,
  },
  prose:
    'At 500 per hour for 40 hours a week, annual pay is 1,040,000, weekly is 20,000, daily is 4,000, and monthly is about 86,666.67.',
} as const;
