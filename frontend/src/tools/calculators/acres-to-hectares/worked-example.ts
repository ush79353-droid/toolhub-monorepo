/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 10 acres to hectares',
  inputs: {
    source: 'acres' as const,
    acres: 10,
    hectares: null,
  },
  outputs: {
    acres: 10,
    hectares: 4.0468564224,
    explanation: '10 ac × 0.40468564224 = 4.0468564224 ha',
  },
  prose:
    '10 acres convert to 4.0468564224 hectares (10 ac × 0.40468564224 = 4.0468564224 ha).',
} as const;
