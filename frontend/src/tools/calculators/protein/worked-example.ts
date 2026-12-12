/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AMDR protein grams from 2000 kcal/day',
  inputs: {
    sex: 'female' as const,
    ageYearsText: '',
    heightText: '',
    heightUnit: 'cm' as const,
    weightText: '',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
    caloriesText: '2000',
    mode: 'general' as const,
    sportFocus: 'athletic' as const,
  },
  outputs: {
    totalKcalPerDay: 2000,
    tdeeSource: 'Calories field',
    proteinAt10PercentG: 50,
    proteinAt20PercentG: 100,
    proteinAt35PercentG: 175,
  },
  prose:
    'At 2000 kcal/day, AMDR protein is 50 g/day at 10%, 100 g/day at 20%, and 175 g/day at 35% (4 kcal/g).',
} as const;
