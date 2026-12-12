/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '172800 seconds to days',
  inputs: {
    source: 'seconds' as const,
    value: 172800,
  },
  outputs: {
    seconds: 172800,
    days: 2,
    explanation: '172800 seconds = 2 days',
  },
  prose: '172800 seconds equals 2 days.',
} as const;
