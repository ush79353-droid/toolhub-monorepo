/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age from March 15, 2000 to November 29, 2025',
  inputs: {
    dateOfBirth: '2000-03-15',
    comparisonDate: '2025-11-29',
  },
  outputs: {
    years: 25,
    months: 8,
    days: 14,
    totalDays: 9390,
    totalMonths: 308,
    nextBirthdayIso: '2026-03-15',
    daysUntilBirthday: 106,
    dateOfBirthLabel: 'March 15, 2000',
    comparisonDateLabel: 'November 29, 2025',
  },
  prose:
    'Someone born March 15, 2000 is 25 years, 8 months, and 14 days old on November 29, 2025 (9,390 total days).',
} as const;
