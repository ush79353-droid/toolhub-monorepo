/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2.5 kilometers to meters',
  inputs: {
    source: 'km' as const,
    km: 2.5,
    m: null,
  },
  outputs: {
    source: 'km',
    km: 2.5,
    m: 2500,
    explanation: '2.5 km × 1000 = 2500 m',
  },
  prose:
    '2.5 kilometers equals 2500 meters.',
} as const;
