/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 acres to ares',
  inputs: {
    source: 'acres' as const,
    acres: 5,
    ares: null,
  },
  outputs: {
    acres: 5,
    ares: 202.34282112,
    explanation: '5 ac × 40.468564224 = 202.34282112 a',
  },
  prose:
    '5 acres convert to 202.34282112 ares (5 ac × 40.468564224 = 202.34282112 a).',
} as const;
