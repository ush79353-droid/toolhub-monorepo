/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kg at 1000 vs 500 g at 600',
  kind: 'weight' as const,
  inputs: {
    optionA: { quantity: 1, unit: 'kg' as const, cost: 1000, currency: 'PKR' as const },
    optionB: { quantity: 500, unit: 'g' as const, cost: 600, currency: 'PKR' as const },
  },
  outputs: {
    pricePerBaseA: 1,
    pricePerBaseB: 1.2,
    cheaperOption: 'A' as const,
    savingsPerBase: 0.19999999999999996,
    savingsPercentage: 19.999999999999996,
  },
  prose:
    'Option A at 1 kg for 1000 (1 per g) is cheaper than option B at 500 g for 600 (1.2 per g); option A saves 0.19999999999999996 per g (~19.999999999999996%).',
} as const;
