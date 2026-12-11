/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 hour plus 2 hours',
  inputs: {
    entries: [
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 0, seconds: 0 },
    ],
    resultFormat: 'hours-minutes-seconds' as const,
  },
  outputs: {
    totalSeconds: 10800,
    hours: 3,
    minutes: 0,
    seconds: 0,
    formattedHms: '3 hours, 0 minutes, 0 seconds',
  },
  prose:
    'Adding 1 hour and 2 hours gives a total of 3 hours, 0 minutes, 0 seconds.',
} as const;
