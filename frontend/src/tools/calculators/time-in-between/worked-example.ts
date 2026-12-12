/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Elapsed from 08:00:00 to 17:00:00',
  inputs: {
    start: { hours: 8, minutes: 0, seconds: 0 },
    end: { hours: 17, minutes: 0, seconds: 0 },
  },
  outputs: {
    totalSeconds: 32400,
    hours: 9,
    minutes: 0,
    seconds: 0,
    primaryLabel: '9 hours, 0 minutes, 0 seconds',
    formatted: '09:00:00',
    copyText: 'The elapsed time is 9 hours, 0 minutes, 0 seconds.',
  },
  prose:
    'From 08:00:00 to 17:00:00, the elapsed time is 9 hours, 0 minutes, 0 seconds (09:00:00).',
} as const;
