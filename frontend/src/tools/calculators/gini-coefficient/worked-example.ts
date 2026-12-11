/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gini coefficient from Lorenz areas A and B',
  inputs: {
    areaA: 1200,
    areaB: 3800,
  },
  outputs: {
    giniCoefficient: 0.24,
  },
  prose:
    'With Lorenz area A of 1200 and area B of 3800, the Gini coefficient is 0.24.',
} as const;
