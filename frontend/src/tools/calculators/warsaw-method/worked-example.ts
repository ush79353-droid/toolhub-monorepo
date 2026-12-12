/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fat-protein units with IC ratio 10',
  inputs: {
    fatGrams: 20,
    proteinGrams: 30,
    icRatio: 10,
  },
  outputs: {
    fatCalories: 180,
    proteinCalories: 120,
    totalCalories: 300,
    carbEquivalentGrams: 30,
    fpu: 3,
    insulinUnits: 3,
    extendedBolusLabel: 'Over 5 hours',
  },
  prose:
    'A meal with 20 g fat and 30 g protein (300 kcal, 3 FPU, 30 g carb equivalent) needs about 3 units at IC 10, with an extended bolus over 5 hours.',
} as const;