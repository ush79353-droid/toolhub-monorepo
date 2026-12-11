/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 grams to avoirdupois ounces',
  inputs: {
    source: 'g' as const,
    g: 100,
    oz: null,
  },
  outputs: {
    g: 100,
    oz: 3.5273961949580412,
  },
  prose:
    '100 g equals 3.5273961949580412 avoirdupois ounces.',
} as const;
