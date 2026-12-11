/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly wage to salary periods',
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
    'At 500 hourly for 40 hours per week (2,080 annual hours), pay is 4,000 daily, 20,000 weekly, 40,000 biweekly, 86,666.66666666667 monthly, and 1,040,000 annually.',
} as const;
