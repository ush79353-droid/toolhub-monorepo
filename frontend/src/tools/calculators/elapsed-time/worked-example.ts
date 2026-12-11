/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Elapsed time from 8:00:00 to 10:00:00',
  inputs: {
    start: { hours: 8, minutes: 0, seconds: 0 },
    end: { hours: 10, minutes: 0, seconds: 0 },
  },
  outputs: {
    isValid: true,
    totalSeconds: 7200,
    hours: 2,
    minutes: 0,
    seconds: 0,
    overnight: false,
    primaryLabel: '2 hours, 0 minutes, 0 seconds',
  },
  prose:
    'From 8:00:00 to 10:00:00 the elapsed time is 2 hours, 0 minutes, 0 seconds (7200 seconds).',
} as const;
