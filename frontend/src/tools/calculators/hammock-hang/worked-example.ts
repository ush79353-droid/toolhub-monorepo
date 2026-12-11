/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ridgeline ratio for an 8.3 / 10 hang',
  inputs: {
    ridgeline: 8.3,
    hammockLength: 10,
  },
  outputs: {
    ridgelineRatio: 0.8300000000000001,
  },
  prose:
    'A ridgeline of 8.3 on a hammock length of 10 gives a ridgeline ratio of 0.8300000000000001 (83%).',
} as const;
