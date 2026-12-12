/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 43,560 ft² to acres',
  inputs: {
    source: 'squareFeet' as const,
    value: 43560,
    otherUnit: 'm2' as const,
  },
  outputs: {
    squareFeet: 43560,
    acres: 1,
    otherValue: 4046.8564224,
    otherUnit: 'm2' as const,
    explanation: '43560 ft² = 1 ac = 4046.8564224 m²',
  },
  prose:
    '43,560 square feet equals 1 acre, or about 4046.8564224 square meters.',
} as const;
