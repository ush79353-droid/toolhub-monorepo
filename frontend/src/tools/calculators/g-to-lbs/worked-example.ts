/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 500 grams to pounds',
  inputs: {
    source: 'grams' as const,
    grams: 500,
    pounds: null,
  },
  outputs: {
    grams: 500,
    pounds: 1.1023113109243878,
    explanation: '500 g ÷ 453.59237 = 1.102311310924 lb',
  },
  prose:
    '500 grams converts to 1.1023113109243878 pounds (500 g ÷ 453.59237 = 1.102311310924 lb).',
} as const;
