/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Union of A and B',
  inputs: {
    operation: 'union' as const,
    setA: ['1', '2', '3', '4', '5'] as const,
    setB: ['3', '4', '5', '6', '7'] as const,
  },
  outputs: {
    formattedResult: '{1, 2, 3, 4, 5, 6, 7}',
    resultCardinality: 7,
    intersectionAB: ['3', '4', '5'] as const,
    primaryResult: 'A ∪ B = {1, 2, 3, 4, 5, 6, 7}',
  },
  prose:
    'For A = {1, 2, 3, 4, 5} and B = {3, 4, 5, 6, 7}, the union A ∪ B is {1, 2, 3, 4, 5, 6, 7} (7 elements).',
} as const;