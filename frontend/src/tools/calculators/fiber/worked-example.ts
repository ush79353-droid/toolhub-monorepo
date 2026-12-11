/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Energy-scaled fiber at 2000 kcal/day',
  inputs: {
    sex: '' as const,
    ageYearsText: '',
    heightText: '',
    heightUnit: 'cm' as const,
    weightText: '',
    weightUnit: 'kg' as const,
    activityId: 'light' as const,
    caloriesText: '2000',
    energyUnit: 'kcal' as const,
    fiberUnit: 'g' as const,
  },
  outputs: {
    totalKcalPerDay: 2000,
    energyScaledFiberG: 28,
    tdeeSource: 'Calorie intake field',
  },
  prose:
    'At 2000 kcal per day, the energy-scaled fiber target is 28 g/day (14 g per 1,000 kcal).',
} as const;
