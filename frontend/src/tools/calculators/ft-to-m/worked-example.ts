/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 feet to meters',
  inputs: {
    source: 'feet' as const,
    feet: 10,
    meters: null,
  },
  outputs: {
    source: 'feet' as const,
    feet: 10,
    meters: 3.048,
    explanation: '10 ft × 0.3048 = 3.048 m',
  },
  prose: '10 ft equals 3.048 m using the exact factor 0.3048 m per foot.',
} as const;
