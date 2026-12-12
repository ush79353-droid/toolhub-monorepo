/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All subsets of {1, 2, 3}',
  inputs: {
    mode: 'all' as const,
    elementsA: ['1', '2', '3'] as const,
    elementsB: null,
  },
  outputs: {
    n: 3,
    subsetCount: 8,
    properCount: 7,
    listed: true,
    primaryResult: '8 subsets',
    formattedA: '{1, 2, 3}',
    explanation: '{1, 2, 3} has 8 subsets',
    subsets: [
      '∅',
      '{1}',
      '{2}',
      '{1, 2}',
      '{3}',
      '{1, 3}',
      '{2, 3}',
      '{1, 2, 3}',
    ] as const,
  },
  prose:
    'The set {1, 2, 3} has n = 3, so it has 2³ = 8 subsets (including ∅ and the set itself).',
} as const;
