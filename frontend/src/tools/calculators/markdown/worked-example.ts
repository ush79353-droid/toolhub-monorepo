/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Original 100 marked down to 75',
  inputs: {
    originalPrice: 100,
    actualPrice: 75,
    authoritativeFields: ['originalPrice', 'actualPrice'] as const,
  },
  outputs: {
    originalPrice: 100,
    actualPrice: 75,
    markdownAmount: 25,
    markdownPercentage: 25,
  },
  prose:
    'An original price of 100 marked down to an actual price of 75 is a markdown of 25, or 25%.',
} as const;
