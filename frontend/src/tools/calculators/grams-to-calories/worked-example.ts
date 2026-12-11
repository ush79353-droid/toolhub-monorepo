/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 g carbs to calories',
  inputs: {
    carbsG: 10,
    proteinG: 0,
    fatG: 0,
    alcoholMode: 'none' as const,
    alcoholGrams: 0,
    volumeMl: 0,
    abvPercent: 0,
  },
  outputs: {
    carbsKcal: 40,
    proteinKcal: 0,
    fatKcal: 0,
    alcoholKcal: 0,
    alcoholGramsUsed: 0,
    totalKcal: 40,
    carbsPct: 100,
    proteinPct: 0,
    fatPct: 0,
    alcoholPct: 0,
  },
  prose:
    '10 g of carbohydrates with no protein, fat, or alcohol yields 40 kcal.',
} as const;
