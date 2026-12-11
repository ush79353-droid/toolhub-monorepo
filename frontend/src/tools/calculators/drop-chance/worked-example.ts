/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1% drop chance over 100 runs',
  inputs: {
    p: 0.01,
    runs: 100,
    chanceMode: 'percent' as const,
    targetProbability: 0.5,
  },
  outputs: {
    p: 0.01,
    q: 0.99,
    runs: 100,
    percentDisplay: 1,
    oneInNDisplay: 100,
    noDropProbability: 0.3660323412732295,
    atLeastOneProbability: 0.6339676587267705,
    exactlyOneProbability: 0.3697296376497268,
    expectedDrops: 1,
    targetPercent: 50,
    requiredRuns: 69,
    summaryText: '63.40% ≥1 drop · 1.00% × 100 runs · 69 runs for target',
  },
  prose:
    'With a 1% drop chance over 100 independent runs, the chance of at least one drop is about 63.40%, and you need 69 runs to reach a 50% target.',
} as const;
