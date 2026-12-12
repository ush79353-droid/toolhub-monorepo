/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed multi-day countdown',
  inputs: {
    fromIsoLocal: '2027-01-01T10:00:00',
    toIsoLocal: '2027-01-03T12:30:00',
  },
  outputs: {
    totalMilliseconds: 181800000,
    totalSeconds: 181800,
    totalMinutes: 3030,
    totalHours: 50.5,
    totalDays: 2.1041666666666665,
    days: 2,
    hours: 2,
    minutes: 30,
    seconds: 0,
    formattedResult: '2 days, 2 hours, 30 minutes, 0 seconds',
  },
  prose:
    'From 2027-01-01T10:00:00 to 2027-01-03T12:30:00 the time until the target is 2 days, 2 hours, 30 minutes, 0 seconds (50.5 total hours).',
} as const;
