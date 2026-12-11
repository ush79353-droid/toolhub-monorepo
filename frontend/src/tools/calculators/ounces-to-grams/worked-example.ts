/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 ounce to grams',
  inputs: {
    source: 'oz' as const,
    oz: 1,
    g: null,
  },
  outputs: {
    source: 'oz' as const,
    oz: 1,
    g: 28.349523125,
    explanation: '1 oz × 28.349523125 = 28.349523125 g',
  },
  prose:
    '1 ounce converts to 28.349523125 grams using the avoirdupois ounce factor.',
} as const;
