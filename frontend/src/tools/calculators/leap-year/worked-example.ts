/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Check whether 2024 is a leap year',
  inputs: {
    year: 2024,
  },
  outputs: {
    year: 2024,
    isLeapYear: true,
    statusLabel: 'Leap year',
    daysInYear: 366,
    februaryDays: 29,
    nextLeapYear: 2028,
  },
  prose:
    'The year 2024 is a leap year with 366 days and 29 days in February; the next leap year is 2028.',
} as const;
