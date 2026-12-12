/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 2h 45m 30s + 1h 30m 45s',
  inputs: {
    entries: [
      { hours: 2, minutes: 45, seconds: 30 },
      { hours: 1, minutes: 30, seconds: 45 },
    ],
  },
  outputs: {
    totalSeconds: 15375,
    hours: 4,
    minutes: 16,
    seconds: 15,
    formattedResult: '4 hrs | 16 min | 15 sec',
    formattedCompact: '4 hours, 16 minutes, 15 seconds',
  },
  prose:
    'Adding 2 hours 45 minutes 30 seconds and 1 hour 30 minutes 45 seconds totals 4 hours, 16 minutes, 15 seconds (15,375 seconds).',
} as const;
