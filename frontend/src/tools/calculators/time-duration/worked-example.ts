/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Same-day elapsed from 09:15:20 to 17:45:50',
  inputs: {
    start: { hours: 9, minutes: 15, seconds: 20 },
    end: { hours: 17, minutes: 45, seconds: 50 },
  },
  outputs: {
    totalSeconds: 30630,
    absSeconds: 30630,
    hours: 8,
    minutes: 30,
    seconds: 30,
    days: 0,
    isNegative: false,
    formatted: '08 hrs 30 min 30 sec',
    readable: '8 hours, 30 minutes and 30 seconds',
    primaryLabel: '08 hrs 30 min 30 sec',
  },
  prose:
    'From 09:15:20 to 17:45:50, the elapsed duration is 08 hrs 30 min 30 sec (8 hours, 30 minutes and 30 seconds).',
} as const;
