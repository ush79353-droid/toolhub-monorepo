/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in weeks from birth to a later date',
  inputs: {
    dateOfBirth: '2000-01-15',
    currentDate: '2025-01-15',
  },
  outputs: {
    totalDays: 9132,
    decimalWeeks: 1304.5714285714287,
    completedWeeks: 1304,
    remainingDays: 4,
    totalMonths: 300,
    completedYears: 25,
    remainingMonths: 0,
    remainingDaysInAge: 0,
    approxMonths: 300.2465888541838,
    birthDateLabel: 'January 15, 2000',
    currentDateLabel: 'January 15, 2025',
    exactAgeLabel: '25 years, 0 months, 0 days',
    primaryLabel: '1,304.571429 weeks',
  },
  prose:
    'Born on January 15, 2000, by January 15, 2025 you are 1,304.571429 weeks old (1,304 weeks + 4 days).',
} as const;
