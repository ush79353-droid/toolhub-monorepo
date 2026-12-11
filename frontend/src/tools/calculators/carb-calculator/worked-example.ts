/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2000 kcal/day at standard carbohydrate shares',
  inputs: {
    sex: 'female' as const,
    ageYearsText: '',
    heightText: '',
    heightUnit: 'cm' as const,
    weightText: '',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
    totalKcalText: '2000',
  },
  outputs: {
    totalKcalPerDay: 2000,
    carbGramsAt50Percent: 250,
    rdaGrams: 130,
    statusDetail:
      '2,000 kcal/day at 50% carbohydrate ≈ 250 g/day (4 kcal/g).',
  },
  prose:
    'At 2,000 kcal/day, a 50% carbohydrate share is 250 g/day, while the adult RDA floor is 130 g.',
} as const;
