/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Countdown from Sep 1 to Sep 3',
  inputs: {
    fromIsoLocal: '2026-09-01T10:00:00',
    toIsoLocal: '2026-09-03T12:30:00',
  },
  outputs: {
    days: 2,
    hours: 2,
    minutes: 30,
    seconds: 0,
    totalHours: 50.5,
    totalMinutes: 3030,
    totalSeconds: 181800,
    totalMilliseconds: 181800000,
    formattedCountdown: '2 days, 02:30:00',
  },
  prose:
    'From September 1, 2026 at 10:00:00 to September 3, 2026 at 12:30:00 is 2 days, 02:30:00 (50.5 hours).',
} as const;
