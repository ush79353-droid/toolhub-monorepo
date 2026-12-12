/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Isbash D50 at 2 m/s',
  inputs: {
    velocityMs: 2,
    g: 9.806,
    c: 1.2,
    specificGravity: 2.5,
  },
  outputs: {
    d50M: 0.09442442646603365,
  },
  prose:
    'At 2 m/s with g=9.806, C=1.2, and specific gravity 2.5, Isbash D50 is 0.09442442646603365 m.',
} as const;
