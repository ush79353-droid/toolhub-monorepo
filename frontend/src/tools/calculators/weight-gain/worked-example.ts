/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gain 5 kg at normal pace',
  inputs: {
    sex: 'female' as const,
    heightValue: '170',
    heightUnit: 'cm' as const,
    weightValue: '60',
    weightUnit: 'kg' as const,
    ageYears: '28',
    activityId: 'light' as const,
    targetWeightValue: '65',
    targetWeightUnit: 'kg' as const,
    gainPace: 'normal' as const,
  },
  outputs: {
    maintenanceKcal: 1906.1,
    gainCaloriesKcal: 2406.1,
    surplusKcal: 500,
    weeksToGoal: 10,
    formattedMaintenance: '1,906',
    formattedGainCalories: '2,406',
  },
  prose:
    'A 28-year-old woman (170 cm, 60 kg, light activity) targeting 65 kg at normal pace (~0.5 kg/week) needs about 1,906 kcal/day maintenance and ~2,406 kcal/day to gain, reaching goal in about 10 weeks.',
} as const;