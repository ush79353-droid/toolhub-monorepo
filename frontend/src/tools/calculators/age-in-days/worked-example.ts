/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in days from birth to a later date',
  inputs: {
    dateOfBirth: '2000-01-01',
    asOfDate: '2025-01-01',
  },
  outputs: {
    totalDays: 9132,
    totalWeeks: 1304,
    remainingDays: 4,
    years: 25,
    months: 0,
    days: 0,
    primaryLabel: '9,132 days',
    exactAgeLabel: '25 years, 0 months, 0 days',
  },
  prose:
    'Born on January 1, 2000, a person is 9,132 days old on January 1, 2025 (25 years exactly).',
} as const;
