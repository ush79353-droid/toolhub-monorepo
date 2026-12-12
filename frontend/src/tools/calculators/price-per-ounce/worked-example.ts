/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 oz at $20 vs 20 oz at $30',
  inputs: {
    optionA: { weight: 10, weightUnit: 'oz' as const, cost: 20, currency: 'USD' as const },
    optionB: { weight: 20, weightUnit: 'oz' as const, cost: 30, currency: 'USD' as const },
  },
  outputs: {
    pricePerOunceA: 2,
    pricePerOunceB: 1.5,
    cheaperOption: 'B' as const,
    savingsPerOunce: 0.5,
    savingsPercentage: 33.33333333333333,
  },
  prose:
    'Product A at 10 oz for 20 (2 per ounce) costs more than product B at 20 oz for 30 (1.5 per ounce); option B saves 0.5 per ounce (~33.33333333333333%).',
} as const;
