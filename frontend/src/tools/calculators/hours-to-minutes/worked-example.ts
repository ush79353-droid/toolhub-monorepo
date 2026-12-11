/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '7 hours to minutes',
  inputs: {
    source: 'hours' as const,
    hours: 7,
  },
  outputs: {
    hours: 7,
    minutes: 420,
    seconds: 25200,
  },
  prose: '7 hours equals 420 minutes and 25,200 seconds.',
} as const;
