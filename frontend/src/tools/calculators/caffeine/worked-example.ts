/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two mugs of filter coffee for an adult',
  inputs: {
    drink1: 'filterCoffeeMug' as const,
    count1: 2,
    drink2: 'teaCup' as const,
    count2: 0,
    drink3: 'colaCan' as const,
    count3: 0,
    population: 'adult' as const,
  },
  outputs: {
    totalMg: 280,
    maxRecommendedMg: 400,
    formattedTotal: '280',
    formattedMax: '400',
    overLimit: false,
  },
  prose:
    'Two mugs of filter coffee total 280 mg of caffeine, under the adult upper-limit reference of 400 mg.',
} as const;
