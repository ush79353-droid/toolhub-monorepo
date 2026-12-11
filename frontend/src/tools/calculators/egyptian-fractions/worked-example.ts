/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Greedy Egyptian expansion of 2/3',
  inputs: {
    numerator: '2',
    denominator: '3',
  },
  outputs: {
    originalLabel: '2/3',
    simplifiedLabel: '2/3',
    unitDenominators: ['2', '6'],
    expansionLabel: '2/3 = 1/2 + 1/6',
    termCount: 2,
    verified: true,
    primaryResult: '2/3 = 1/2 + 1/6',
  },
  prose:
    'The fraction 2/3 expands greedily to the Egyptian form 1/2 + 1/6.',
} as const;
