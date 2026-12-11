/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25% off a $200 item',
  inputs: {
    price: 200,
    percentage: 25,
  },
  outputs: {
    discountedPrice: 150,
  },
  prose:
    'A 25% discount on a $200 item leaves a discounted merchandise price of $150.',
} as const;
