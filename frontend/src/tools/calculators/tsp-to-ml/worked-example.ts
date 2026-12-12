/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two metric teaspoons to milliliters',
  inputs: {
    teaspoons: 2,
    standard: 'metric' as const,
  },
  outputs: {
    milliliters: 10,
    values: {
      teaspoons: 2,
      milliliters: 10,
      other: 10,
    },
  },
  prose:
    'Two metric teaspoons equal 10 mL (10 cm³).',
} as const;
