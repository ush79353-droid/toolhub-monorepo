/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 hectares to acres',
  inputs: {
    source: 'hectares' as const,
    hectares: 3,
    acres: null,
  },
  outputs: {
    hectares: 3,
    acres: 7.41316144401496,
    explanation: '3 ha × (10000 ÷ 4046.8564224) = 7.413161444015 ac',
  },
  prose:
    '3 hectares convert to 7.41316144401496 acres (3 ha × (10000 ÷ 4046.8564224)).',
} as const;
