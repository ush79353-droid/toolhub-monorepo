/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '78 seconds to minutes',
  inputs: {
    source: 'seconds' as const,
    value: 78,
  },
  outputs: {
    seconds: 78,
    minutes: 1.3,
    explanation: '78 seconds = 1.3 minutes',
  },
  prose: '78 seconds equals 1.3 minutes.',
} as const;
