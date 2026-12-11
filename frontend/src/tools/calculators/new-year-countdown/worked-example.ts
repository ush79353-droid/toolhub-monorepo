/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Countdown from Dec 4 2026 midnight to New Year 2027',
  inputs: {
    fromIsoLocal: '2026-12-04T00:00:00',
  },
  outputs: {
    targetYear: 2027,
    days: 28,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalMilliseconds: 2419200000,
    formattedResult: '28 days, 0 hours, 0 minutes, 0 seconds',
    targetLabel: 'January 1, 2027 at 12:00:00 AM',
    isCelebration: false,
  },
  prose:
    'From local midnight on December 4, 2026 to January 1, 2027 at 12:00:00 AM there are exactly 28 days, 0 hours, 0 minutes, 0 seconds.',
} as const;
