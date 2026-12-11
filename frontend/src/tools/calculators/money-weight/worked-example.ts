/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weight of 100 zinc pennies',
  inputs: {
    quantity: 100,
    weightPerPieceGrams: 2.5,
  },
  outputs: {
    weightGrams: 250,
  },
  prose:
    '100 zinc pennies at 2.5 grams each weigh 250 grams.',
} as const;
