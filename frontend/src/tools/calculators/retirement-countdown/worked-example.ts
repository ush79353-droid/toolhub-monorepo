/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ten years from Jan 1 2026 to Jan 1 2036',
  inputs: {
    fromIso: '2026-01-01T00:00:00',
    toIso: '2036-01-01T00:00:00',
  },
  outputs: {
    isValid: true,
    isPast: false,
    isZero: false,
    totalMilliseconds: 315532800000,
    totalDays: 3652,
    days: 3652,
    years: 10,
    months: 0,
    calendarDays: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    weeks: 521,
    remainingDaysAfterWeeks: 5,
    formattedResult: '10 years, 0 months, 0 days, 0 hours, 0 minutes, 0 seconds',
  },
  prose:
    'From January 1, 2026 to January 1, 2036 the retirement countdown is exactly 10 years (3,652 days).',
} as const;
