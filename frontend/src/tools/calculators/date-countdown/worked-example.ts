/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One full day countdown',
  inputs: {
    fromIsoLocal: '2026-01-01T00:00:00',
    toIsoLocal: '2026-01-02T00:00:00',
  },
  outputs: {
    totalMilliseconds: 86400000,
    totalSeconds: 86400,
    totalMinutes: 1440,
    totalHours: 24,
    totalDays: 1,
    days: 1,
    hours: 0,
    minutes: 0,
    seconds: 0,
    formattedResult: '1 day, 0 hours, 0 minutes, 0 seconds',
  },
  prose:
    'From 2026-01-01T00:00:00 to 2026-01-02T00:00:00 the countdown is 1 day (86,400 seconds).',
} as const;
