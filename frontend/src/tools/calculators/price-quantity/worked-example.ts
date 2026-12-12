/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bulk pack savings vs smaller pack unit price',
  inputs: {
    smallerQuantity: 10,
    smallerPrice: 20,
    largerQuantity: 25,
    largerPrice: 40,
    currency: 'USD' as const,
  },
  outputs: {
    smallerPricePerUnit: 2,
    largerPricePerUnit: 1.6,
    wouldHaveCost: 50,
    youSave: 10,
  },
  prose:
    'Buying 10 units for 20 (2 per unit) versus 25 units for 40 (1.6 per unit): the larger pack would have cost 50 at the smaller unit price, so you save 10.',
} as const;
