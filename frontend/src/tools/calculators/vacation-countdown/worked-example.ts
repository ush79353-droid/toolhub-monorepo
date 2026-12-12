/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Countdown from Jan 1 to Jan 3 vacation start',
  inputs: {
    fromIsoLocal: '2027-01-01T10:00:00',
    toIsoLocal: '2027-01-03T12:30:00',
  },
  outputs: {
    days: 2,
    hours: 2,
    minutes: 30,
    seconds: 0,
    totalHours: 50.5,
    formattedResult: '2 days, 2 hours, 30 minutes, 0 seconds',
  },
  prose:
    'From 2027-01-01 10:00 to vacation start 2027-01-03 12:30 local time, the countdown is 2 days, 2 hours, and 30 minutes (50.5 total hours).',
} as const;