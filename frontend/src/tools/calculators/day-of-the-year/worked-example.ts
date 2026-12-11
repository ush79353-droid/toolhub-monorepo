/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Day of year for December 24, 2026',
  inputs: {
    selectedIso: '2026-12-24',
  },
  outputs: {
    selectedDateLabel: 'December 24, 2026',
    weekday: 'Thursday',
    dayOfYear: 358,
    totalDaysInYear: 365,
    daysRemaining: 7,
    daysElapsed: 358,
    isLeapYear: false,
    year: 2026,
    progressPercent: 98.1,
    ordinalLabel: 'This is day 358 of the year 2026 (358th day).',
    remainingLabel: 'There are 7 days left in 2026.',
  },
  prose:
    'December 24, 2026 is day 358 of 365 in 2026, with 7 days left in the year.',
} as const;
