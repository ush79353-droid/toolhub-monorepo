/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Actual cash value after partial useful life',
  inputs: {
    purchasePrice: 25000,
    expectedLife: 10,
    currentAge: 3,
  },
  outputs: {
    actualCashValue: 17500,
  },
  prose:
    'A $25,000 item with a 10-year expected life that is 3 years old has an actual cash value of $17,500.',
} as const;
