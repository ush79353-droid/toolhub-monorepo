/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1:20:30 minus 0:35:45',
  inputs: {
    time1: { hours: 1, minutes: 20, seconds: 30 },
    time2: { hours: 0, minutes: 35, seconds: 45 },
  },
  outputs: {
    totalSeconds: 2685,
    hours: 0,
    minutes: 44,
    seconds: 45,
    isNegative: false,
    formatted: '0 hrs 44 min 45 sec',
    formattedCompact: '0:44:45',
    primaryLabel: '0 hrs 44 min 45 sec',
  },
  prose:
    'Subtracting 0:35:45 from 1:20:30 leaves 0 hrs 44 min 45 sec (2,685 seconds).',
} as const;
