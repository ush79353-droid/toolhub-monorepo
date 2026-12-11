/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female light-activity maintenance macros',
  inputs: {
    sex: 'female' as const,
    heightValue: '165',
    heightUnit: 'cm' as const,
    weightValue: '60',
    weightUnit: 'kg' as const,
    ageYears: '30',
    activityId: 'light' as const,
    goalMode: 'maintain' as const,
    targetWeightValue: '',
    targetWeightUnit: 'kg' as const,
    changePace: 'normal' as const,
  },
  outputs: {
    bmrKcal: 1320.25,
    maintenanceKcal: 1848.35,
    formattedMaintenance: '1,848',
    targetKcal: 1848.35,
    formattedTarget: '1,848',
    proteinMinG: 46.20875,
    proteinMaxG: 161.73062499999997,
    carbMinG: 207.93937499999998,
    carbMaxG: 300.356875,
    fatMinG: 41.074444444444445,
    fatMaxG: 71.88027777777776,
  },
  prose:
    'A 30-year-old female at 165 cm and 60 kg with light activity has a maintenance target of about 1,848 kcal/day (BMR 1320.25 × PAL 1.4).',
} as const;
