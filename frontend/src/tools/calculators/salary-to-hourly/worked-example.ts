/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual salary to hourly wage',
  inputs: {
    hoursPerWeek: 40,
    sourceField: 'annual' as const,
    sourceAmount: 1040000,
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
    'A $1,040,000 annual salary at 40 hours/week equals $500/hour, $4,000/day, $20,000/week, and about $86,666.67/month.',
} as const;
