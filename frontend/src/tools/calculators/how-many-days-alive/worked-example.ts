/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days alive from birth to a fixed date',
  inputs: {
    dateOfBirth: '2000-02-28',
    calculateOn: '2026-07-21',
  },
  outputs: {
    totalDays: 9640,
    completeWeeks: 1377,
    remainingDays: 1,
    calendarYears: 26,
    calendarMonths: 4,
    calendarDaysRemainder: 23,
    totalMonths: 316,
    primaryLabel: '9,640 days',
    exactAgeLabel: '26 years, 4 months, 23 days',
    birthDateLabel: 'February 28, 2000',
    calculateOnLabel: 'July 21, 2026',
  },
  prose:
    'Born February 28, 2000, you have been alive 9,640 days (26 years, 4 months, 23 days) as of July 21, 2026.',
} as const;
