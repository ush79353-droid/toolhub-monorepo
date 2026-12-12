/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Purchase price per square foot',
  inputs: {
    price: 500000,
    area: 2500,
  },
  outputs: {
    pricePerArea: 200,
  },
  prose:
    'A property priced at 500000 with 2500 square feet costs 200 per square foot.',
} as const;
