/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Absolute difference 5:30:45 vs 2:15:20',
  inputs: {
    time1: { hours: 5, minutes: 30, seconds: 45 },
    time2: { hours: 2, minutes: 15, seconds: 20 },
  },
  outputs: {
    totalSeconds: 11725,
    absSeconds: 11725,
    days: 0,
    hours: 3,
    minutes: 15,
    seconds: 25,
    isNegative: false,
    formatted: '03 hrs 15 min 25 sec',
    formattedCompact: '3:15:25',
    readable: '3 hours, 15 minutes and 25 seconds',
  },
  prose:
    'The absolute difference between 5 hrs 30 min 45 sec and 2 hrs 15 min 20 sec is 3 hrs 15 min 25 sec (11,725 seconds).',
} as const;
