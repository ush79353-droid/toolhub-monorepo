/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '13 hours to seconds',
  inputs: {
    source: 'hours' as const,
    hours: 13,
  },
  outputs: {
    hours: 13,
    minutes: 780,
    seconds: 46800,
  },
  prose: '13 hours equals 46,800 seconds and 780 minutes.',
} as const;
