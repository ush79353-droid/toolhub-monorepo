/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female maintenance keto macros at light activity',
  inputs: {
    sex: 'female' as const,
    heightValue: '165',
    heightUnit: 'cm' as const,
    weightValue: '65',
    weightUnit: 'kg' as const,
    ageYears: '30',
    activityId: 'light' as const,
    targetWeightValue: '65',
    targetWeightUnit: 'kg' as const,
    dietPace: 'normal' as const,
    fatPct: '75',
    carbPct: '5',
    proteinPct: '20',
    macroMassUnit: 'g' as const,
  },
  outputs: {
    bmrKcal: 1370.25,
    maintenanceKcal: 1918.35,
    formattedMaintenance: '1,918',
    allocatedKcal: 1918.35,
    formattedAllocated: '1,918',
    changeDirection: 'maintain' as const,
    weeksToGoal: 0,
    fatPct: 75,
    carbPct: 5,
    proteinPct: 20,
    fatG: 159.8625,
    carbG: 23.979375,
    proteinG: 95.9175,
    formattedFatMass: '159.9',
    formattedCarbMass: '24',
    formattedProteinMass: '95.9',
    explanation:
      'Mifflin–St Jeor BMR ≈ 1,370 kcal/day × PAL 1.4 ≈ 1,918 kcal/day maintenance; allocated 1,918 kcal/day at 75/5/20 fat/carb/protein.',
  },
  prose:
    'A 30-year-old female at 165 cm and 65 kg with light activity has maintenance of about 1,918 kcal/day; at 75/5/20 that is roughly 159.9 g fat, 24 g carbohydrate, and 95.9 g protein.',
} as const;
