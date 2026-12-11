/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Water volume to weight in pounds',
  inputs: {
    source: 'liters' as const,
    category: 'food' as const,
    substanceId: 'water',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    liters: 5,
    pounds: null,
  },
  outputs: {
    substanceName: 'Water',
    densityKgPerL: 1,
    liters: 5,
    pounds: 11.023113109243878,
    kilograms: 5,
    explanation: '5 L × 1 kg/L ÷ 0.45359237 = 11.023113109244 lb',
  },
  prose:
    '5 liters of water (density 1 kg/L) weighs 11.023113109243878 pounds.',
} as const;
