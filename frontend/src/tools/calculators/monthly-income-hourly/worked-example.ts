/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly rate from 100,000 monthly at 40 hours/week',
  inputs: {
    hoursPerWeek: 40,
    sourceField: 'monthly' as const,
    sourceAmount: 100_000,
  },
  outputs: {
    annualHours: 2080,
    monthly: 100000,
    hourly: 576.9230769230769,
  },
  prose:
    'A monthly income of 100,000 at 40 hours per week (2,080 annual hours) equals 576.9230769230769 per hour.',
} as const;
