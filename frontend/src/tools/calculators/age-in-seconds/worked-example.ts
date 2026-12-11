/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in seconds across a leap year',
  inputs: {
    dateOfBirth: '2024-01-01',
    currentDate: '2025-01-01',
  },
  outputs: {
    totalDays: 366,
    totalSeconds: 31622400,
    totalMilliseconds: 31622400000,
    totalMinutes: 527040,
    totalHours: 8784,
    totalWeeks: 52,
    weekRemainderDays: 2,
    approxMonths: 12.024887574693526,
    approxYears: 1.0020739645577939,
    completedYears: 1,
    remainingMonths: 0,
    remainingDays: 0,
    totalMonths: 12,
    birthDateLabel: 'January 1, 2024',
    currentDateLabel: 'January 1, 2025',
    exactAgeLabel: '1 year, 0 months, 0 days',
    primaryLabel: '31,622,400 seconds',
  },
  prose:
    'From January 1, 2024 to January 1, 2025 (a leap year) you are 31,622,400 seconds old — 1 year, 0 months, 0 days.',
} as const;
