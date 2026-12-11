/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Love score for Alice and Bob',
  inputs: {
    name1: 'Alice',
    name2: 'Bob',
  },
  outputs: {
    score: 58,
  },
  prose:
    'The love score for Alice and Bob is 58.',
} as const;
