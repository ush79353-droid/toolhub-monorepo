/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Coverage width from rod and fullness',
  inputs: {
    rodWidthCm: 200,
    fullnessRatio: 2,
  },
  outputs: {
    coverageWidthCm: 400,
  },
  prose:
    'A 200 cm rod width at a fullness ratio of 2 needs 400 cm of curtain coverage width.',
} as const;
