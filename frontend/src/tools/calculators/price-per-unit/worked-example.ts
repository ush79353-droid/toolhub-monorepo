/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 lb at 8.4 vs 5 lb at 3.5',
  kind: 'weight' as const,
  inputs: {
    optionA: { quantity: 10, unit: 'lb' as const, cost: 8.4, currency: 'USD' as const },
    optionB: { quantity: 5, unit: 'lb' as const, cost: 3.5, currency: 'USD' as const },
  },
  outputs: {
    pricePerUnitA: 0.8400000000000001,
    pricePerUnitB: 0.7,
    cheaperOption: 'B' as const,
    savingsPerBase: 0.0003086471670588288,
    savingsPercentage: 20.000000000000014,
  },
  prose:
    'Option A at 10 lb for 8.4 (0.8400000000000001 per lb) costs more than option B at 5 lb for 3.5 (0.7 per lb); option B saves about 20.000000000000014% on a per-base-unit basis.',
} as const;
