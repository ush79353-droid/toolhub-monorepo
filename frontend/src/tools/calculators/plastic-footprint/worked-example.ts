/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One PET bottle per week',
  inputs: {
    petBottlesPerWeek: 1,
    bagsPerWeek: 0,
    foodWrappersPerWeek: 0,
    yogurtPerWeek: 0,
    cottonSwabsPerWeek: 0,
    detergentPerHalfYear: 0,
    bathBottlesPerHalfYear: 0,
    refillPerHalfYear: 0,
    toothbrushesPerYear: 0,
    toothpastePerYear: 0,
    takeAwayBoxPerWeek: 0,
    takeAwayCupPerWeek: 0,
    strawsPerMonth: 0,
    cutleryPerMonth: 0,
    platesPerMonth: 0,
    otherKgPerYear: 0,
  },
  outputs: {
    kgPerYear: 1.878,
    lbPerYear: 4.141,
    lifetimeKg: 140.882,
  },
  prose:
    'One 36 g PET bottle per week is about 1.878 kg of plastic per year, or roughly 140.882 kg over a 75-year lifetime.',
} as const;
