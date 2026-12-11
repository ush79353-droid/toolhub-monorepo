/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in hours from birth to a later date',
  inputs: {
    dateOfBirth: '2000-01-01',
    currentDate: '2025-01-01',
  },
  outputs: {
    totalDays: 9132,
    totalHours: 219168,
    totalMinutes: 13150080,
    totalSeconds: 789004800,
    primaryLabel: '219,168 hours',
    exactAgeLabel: '25 years, 0 months, 0 days',
  },
  prose:
    'Born on January 1, 2000, a person is 219,168 hours old on January 1, 2025 (9,132 days).',
} as const;
