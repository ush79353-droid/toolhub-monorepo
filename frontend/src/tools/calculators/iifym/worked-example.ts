/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female maintenance macros at light activity',
  inputs: {
    sex: 'female' as const,
    heightValue: '165',
    heightUnit: 'cm' as const,
    weightValue: '65',
    weightUnit: 'kg' as const,
    ageYears: '30',
    activityId: 'light' as const,
    goalMode: 'maintain' as const,
    targetWeightValue: '',
    targetWeightUnit: 'kg' as const,
    changePace: 'normal' as const,
  },
  outputs: {
    bmrKcal: 1370.25,
    maintenanceKcal: 1918.35,
    formattedMaintenance: '1,918',
    targetKcal: 1918.35,
    formattedTarget: '1,918',
    macros: {
      proteinMinG: 47.95875,
      proteinMaxG: 167.85562499999997,
      carbMinG: 215.81437499999998,
      carbMaxG: 311.731875,
      fatMinG: 42.63,
      fatMaxG: 74.60249999999999,
    },
  },
  prose:
    'A 30-year-old female at 165 cm and 65 kg with light activity has maintenance about 1,918 kcal/day (protein ~48–168 g, carbs ~216–312 g, fat ~43–75 g).',
} as const;
