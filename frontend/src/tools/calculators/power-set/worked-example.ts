/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Power set of {1, 2, 3}',
  inputs: {
    elements: ['1', '2', '3'] as const,
  },
  outputs: {
    cardinality: 3,
    powerSetSize: 8,
    formattedSet: '{1, 2, 3}',
    formattedPowerSet:
      '{∅, {1}, {2}, {1, 2}, {3}, {1, 3}, {2, 3}, {1, 2, 3}}',
    explanation: 'A = {1, 2, 3}; |𝒫(A)| = 8',
    verified: true,
  },
  prose:
    'For A = {1, 2, 3}, |A| = 3 so |𝒫(A)| = 2³ = 8 subsets: ∅, {1}, {2}, {1, 2}, {3}, {1, 3}, {2, 3}, and {1, 2, 3}.',
} as const;
