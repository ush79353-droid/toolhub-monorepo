/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two US tablespoons to milliliters',
  inputs: {
    tablespoons: 2,
    standard: 'us' as const,
  },
  outputs: {
    milliliters: 29.5735295625,
    values: {
      tablespoons: 2,
      milliliters: 29.5735295625,
      other: 6,
    },
  },
  prose:
    'Two US tablespoons equal 29.5735295625 mL (about 6 US teaspoons).',
} as const;
