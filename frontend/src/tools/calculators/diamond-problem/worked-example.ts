/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two factors 13 and 4',
  inputs: {
    factorA: 13,
    factorB: 4,
  },
  outputs: {
    mode: 'two-factors' as const,
    factorA: 13,
    factorB: 4,
    product: 52,
    sum: 17,
    formattedA: '13',
    formattedB: '4',
    formattedProduct: '52',
    formattedSum: '17',
    explanation: 'Factors 13 and 4: product 52, sum 17.',
  },
  prose:
    'With factors 13 and 4, the diamond product is 52 and the sum is 17.',
} as const;
