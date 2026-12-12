/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PSA doubles from 2 to 4 over 90 days',
  inputs: {
    olderPsa: 2,
    newerPsa: 4,
    elapsedDays: 90,
  },
  outputs: {
    doublingTimeDays: 90,
    trend: 'rising' as const,
    formattedDoublingTime: '90',
  },
  prose:
    'When PSA rises from 2 to 4 ng/mL over 90 days, the doubling time is 90 days.',
} as const;
