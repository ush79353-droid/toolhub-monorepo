/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 acre to square feet',
  inputs: {
    source: 'acres' as const,
    acres: 1,
    squareFeet: null,
  },
  outputs: {
    acres: 1,
    squareFeet: 43560,
    explanation: '1 ac × 43,560 = 43,560 ft²',
  },
  prose:
    '1 acre equals 43,560 square feet (1 ac × 43,560 = 43,560 ft²).',
} as const;
