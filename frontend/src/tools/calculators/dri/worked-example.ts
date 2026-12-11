/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sedentary male 180 cm / 80 kg / ages 19–50',
  inputs: {
    sex: 'male' as const,
    ageBand: 'y19_50' as const,
    heightCm: 180,
    weightKg: 80,
    activityId: 'little_no' as const,
  },
  outputs: {
    caloriesKcal: 2280,
    caloriesDisplay: '2,280',
    bmi: 24.691358024691358,
    carbsLowGrams: 257,
    carbsHighGrams: 371,
    proteinLowGrams: 57,
    proteinHighGrams: 200,
    fatLowGrams: 51,
    fatHighGrams: 89,
    fiberGrams: 32,
    waterLiters: 2.3,
  },
  prose:
    'A sedentary male 180 cm and 80 kg (ages 19–50) has an estimated daily energy need of 2,280 kcal, with carbs 257–371 g, protein 57–200 g, fat 51–89 g, fiber 32 g, and water 2.3 L.',
} as const;
