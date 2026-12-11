/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three stages with 4, 3, and 2 choices',
  inputs: {
    values: [4, 3, 2] as const,
  },
  outputs: {
    product: '24',
    productGrouped: '24',
    formula: '4 × 3 × 2',
    stageCount: 3,
    primaryResult: 'N = 4 × 3 × 2 = 24',
    explanation:
      'There are 24 possible ways to make one selection from each of the 3 stages.',
  },
  prose:
    'With 4 choices, then 3, then 2, the fundamental counting principle gives N = 4 × 3 × 2 = 24 possible outcomes.',
} as const;
