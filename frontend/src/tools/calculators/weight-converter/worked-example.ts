/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 pounds in metric and imperial mass units',
  inputs: {
    pounds: 5,
  },
  outputs: {
    kilograms: 2.26796185,
    pounds: 5,
    grams: 2267.96185,
    ounces: 80,
  },
  prose:
    '5 pounds equals 2.26796185 kg, 2267.96185 g, and 80 oz in this synchronized mass grid.',
} as const;