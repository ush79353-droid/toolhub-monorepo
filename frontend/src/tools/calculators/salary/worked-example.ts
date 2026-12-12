/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly to annual salary',
  inputs: {
    hourlyPay: 500,
    hoursPerDay: 8,
    daysPerWeek: 5,
  },
  outputs: {
    hourly: 500,
    daily: 4000,
    weekly: 20000,
    monthly: 86666.66666666667,
    annual: 1040000,
    hoursPerWeek: 40,
    annualScheduledDays: 260,
  },
  prose:
    'At $500/hour for 8 hours/day and 5 days/week, weekly pay is $20,000 and annual pay is $1,040,000 (monthly ≈ $86,666.67).',
} as const;
