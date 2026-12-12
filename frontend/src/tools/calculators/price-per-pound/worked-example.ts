/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 lb at $40 vs 20 lb at $60',
  inputs: {
    optionA: { weight: 10, weightUnit: 'lb' as const, cost: 40, currency: 'USD' as const },
    optionB: { weight: 20, weightUnit: 'lb' as const, cost: 60, currency: 'USD' as const },
  },
  outputs: {
    pricePerPoundA: 4,
    pricePerPoundB: 3,
    cheaperOption: 'B' as const,
    savingsPerPound: 1,
    savingsPercentage: 33.33333333333333,
  },
  prose:
    'Product A at 10 lb for 40 (4 per pound) costs more than product B at 20 lb for 60 (3 per pound); option B saves 1 per pound (~33.33333333333333%).',
} as const;
