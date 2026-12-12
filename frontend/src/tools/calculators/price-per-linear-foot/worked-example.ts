/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ft at $500 vs 200 ft at $1200',
  inputs: {
    optionA: { length: 100, lengthUnit: 'ft' as const, cost: 500, currency: 'USD' as const },
    optionB: { length: 200, lengthUnit: 'ft' as const, cost: 1200, currency: 'USD' as const },
  },
  outputs: {
    pricePerLinearFootA: 5,
    pricePerLinearFootB: 6,
    cheaperOption: 'A' as const,
    savingsPerFoot: 1,
    savingsPercentage: 20,
  },
  prose:
    'Material A at 100 ft for 500 (5 per linear foot) is cheaper than material B at 200 ft for 1200 (6 per linear foot); option A saves 1 per foot (20%).',
} as const;
