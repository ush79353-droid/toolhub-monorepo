/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GRM from price and annual rent',
  inputs: {
    propertyPrice: 240000,
    annualGrossRentalIncome: 24000,
  },
  outputs: {
    grm: 10,
  },
  prose:
    'A property priced at 240000 with annual gross rental income of 24000 has a gross rent multiplier of 10.',
} as const;
