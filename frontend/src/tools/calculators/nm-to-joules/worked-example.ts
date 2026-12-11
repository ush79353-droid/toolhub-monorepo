/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Work at 0°: 10 N over 5 m',
  inputs: {
    forceN: 10,
    distanceM: 5,
    angleDeg: 0,
  },
  outputs: {
    workJoules: 50,
  },
  prose:
    'A 10 N force over 5 m at 0° does 50 joules of work (W = F d cos θ).',
} as const;
