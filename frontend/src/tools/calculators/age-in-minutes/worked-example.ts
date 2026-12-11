/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in minutes from birth to a later date',
  inputs: {
    dateOfBirth: '2000-01-01',
    currentDate: '2025-01-01',
  },
  outputs: {
    totalDays: 9132,
    totalMinutes: 13150080,
    totalHours: 219168,
    totalSeconds: 789004800,
    totalWeeks: 1304,
    remainingDays: 4,
    years: 25,
    months: 0,
    days: 0,
    totalMonths: 300,
    birthDateLabel: 'January 1, 2000',
    currentDateLabel: 'January 1, 2025',
    exactAgeLabel: '25 years, 0 months, 0 days',
    primaryLabel: '13,150,080 minutes',
  },
  prose:
    'Born on January 1, 2000, by January 1, 2025 you are 13,150,080 minutes old (25 years, 0 months, 0 days).',
} as const;
