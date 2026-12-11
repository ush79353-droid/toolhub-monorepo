/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NNT from 20% vs 10% risk',
  inputs: {
    controlRisk: 0.2,
    experimentalRisk: 0.1,
  },
  outputs: {
    arrPercentagePoints: 10,
    metric: 'NNT' as const,
    nntOrNnh: 10,
  },
  prose:
    'With control risk 20% and experimental risk 10%, ARR is 10 percentage points and NNT is 10.',
} as const;
