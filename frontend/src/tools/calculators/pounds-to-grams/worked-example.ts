/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 pound to grams',
  inputs: {
    source: 'pounds' as const,
    pounds: 1,
    grams: null,
  },
  outputs: {
    pounds: 1,
    grams: 453.59237,
    explanation: '1 lb × 453.59237 = 453.59237 g',
  },
  prose:
    '1 pound equals 453.59237 grams (1 lb × 453.59237 = 453.59237 g).',
} as const;
