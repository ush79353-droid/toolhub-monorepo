/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kg loss over 7 days',
  inputs: {
    sex: 'female' as const,
    ageYears: 30,
    heightCm: 165,
    currentWeightKg: 70,
    targetWeightKg: 69,
    days: 7,
    asOfDate: '2026-11-22',
    targetDate: '2026-11-29',
  },
  outputs: {
    weightDeltaKg: 1,
    dailyDeficitKcal: 1100,
    totalKcal: 7700,
    bmrKcal: 1420.25,
    maintenanceKcal: 1704.3,
    plannedIntakeKcal: 604.3,
    formattedDailyDeficit: '1,100',
    formattedMaintenance: '1,704',
    formattedPlannedIntake: '604',
  },
  prose:
    'A 30-year-old woman at 165 cm and 70 kg targeting 69 kg in 7 days needs about 1,100 kcal/day deficit (planned intake ~604 kcal/day against ~1,704 kcal maintenance).',
} as const;
