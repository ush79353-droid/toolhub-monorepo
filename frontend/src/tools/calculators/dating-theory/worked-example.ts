/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Optimal stopping with 5 candidates',
  inputs: {
    n: 5,
    strategy: 'optimal' as const,
    rejectPercent: 0,
    rejectCountCustom: 0,
  },
  outputs: {
    rejectCount: 1,
    selectionStart: 2,
    probability: 0.41666666666666663,
    probabilityPercent: 41.666666666666664,
    formattedProbability: '41.67%',
  },
  prose:
    'With 5 candidates under the optimal ≈1/e rule, reject the first 1 and the chance of selecting the overall best is about 41.67%.',
} as const;
