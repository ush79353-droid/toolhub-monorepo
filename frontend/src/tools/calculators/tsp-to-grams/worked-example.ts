/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two US teaspoons of granulated sugar to grams',
  inputs: {
    source: 'volume' as const,
    categoryId: 'sugar',
    typeId: 'granulated-sugar',
    densityValue: 845,
    densityUnit: 'kgPerM3' as const,
    teaspoons: 2,
    volumeUnit: 'usTsp' as const,
    grams: null,
  },
  outputs: {
    ingredientName: 'Granulated sugar',
    densityGPerMl: 0.845,
    teaspoons: 2,
    volumeMl: 9.8578431875,
    grams: 8.3298774934375,
    explanation:
      '2 US tsp × 4.92892159375 mL × 0.845 g/mL = 8.329877493438 g',
  },
  prose:
    'Two US teaspoons of granulated sugar (0.845 g/mL) weigh 8.3298774934375 g.',
} as const;
