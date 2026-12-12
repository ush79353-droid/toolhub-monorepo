/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 2h 30m 45s + 1h 15m 30s',
  inputs: {
    times: [
      { hours: 2, minutes: 30, seconds: 45 },
      { hours: 1, minutes: 15, seconds: 30 },
    ],
  },
  outputs: {
    totalSeconds: 13575,
    days: 0,
    hours: 3,
    minutes: 46,
    seconds: 15,
    isNegative: false,
    formatted: '3 hrs 46 min 15 sec',
    formattedCompact: '3:46:15',
  },
  prose:
    'Adding 2 hrs 30 min 45 sec and 1 hr 15 min 30 sec yields 3 hrs 46 min 15 sec (13,575 seconds).',
} as const;
