/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Purchase price per square meter',
  inputs: {
    price: 500000,
    area: 250,
  },
  outputs: {
    pricePerArea: 2000,
  },
  prose:
    'A property priced at 500000 with 250 square meters costs 2000 per square meter.',
} as const;
