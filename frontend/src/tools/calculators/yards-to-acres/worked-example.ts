/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One acre in square yards',
  inputs: {
    source: 'squareYards' as const,
    squareYards: 4840,
    acres: null,
  },
  outputs: {
    squareYards: 4840,
    acres: 1,
    squareMeters: 4046.8564224,
  },
  prose:
    '4,840 square yards equals exactly 1 acre (4,046.8564224 m²).',
} as const;