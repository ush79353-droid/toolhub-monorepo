/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 ft² vs 150000 in² material comparison',
  inputs: {
    optionA: { area: 1000, areaUnit: 'sqft' as const, cost: 200000, currency: 'USD' as const },
    optionB: { area: 150000, areaUnit: 'sqin' as const, cost: 180000, currency: 'USD' as const },
  },
  outputs: {
    pricePerSquareInchA: 1.3888888888888888,
    pricePerSquareInchB: 1.2,
    cheaperOption: 'B' as const,
    savingsPerSquareInch: 0.18888888888888888,
    savingsPercentage: 15.74074074074074,
  },
  prose:
    'Option A at 1000 ft² for 200000 (1.3888888888888888 per in²) costs more than option B at 150000 in² for 180000 (1.2 per in²); option B saves 0.18888888888888888 per in² (~15.74074074074074%).',
} as const;
