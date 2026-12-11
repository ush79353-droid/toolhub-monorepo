/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in months from birth to a later date',
  inputs: {
    dateOfBirth: '2000-01-15',
    currentDate: '2025-01-15',
  },
  outputs: {
    totalMonths: 300,
    completedYears: 25,
    remainingMonths: 0,
    remainingDays: 0,
    totalDays: 9132,
    totalWeeks: 1304,
    weekRemainderDays: 4,
    totalHours: 219168,
    totalMinutes: 13150080,
    totalSeconds: 789004800,
    birthDateLabel: 'January 15, 2000',
    currentDateLabel: 'January 15, 2025',
    exactAgeLabel: '25 years, 0 months, 0 days',
    primaryLabel: '300 months',
  },
  prose:
    'Born on January 15, 2000, by January 15, 2025 you are 300 months old (25 years, 0 months, 0 days).',
} as const;
