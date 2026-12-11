/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2,000 kcal at 30% total fat',
  inputs: {
    caloriesText: '2000',
  },
  outputs: {
    totalKcalPerDay: 2000,
    fatGramsAt30Percent: 66.66666666666667,
    saturatedFatMaxGrams: 22.22222222222222,
    statusDetail:
      '2,000 kcal/day at 30% total fat ≈ 66.7 g/day (9 kcal/g).',
  },
  prose:
    'At 2,000 kcal/day and 30% of energy from fat, total fat is about 66.7 g/day (9 kcal/g).',
} as const;
