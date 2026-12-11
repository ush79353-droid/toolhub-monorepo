/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Intact adult dog food calories at 10 kg',
  inputs: {
    typeId: 'intact' as const,
    weightKg: 10,
    caloriesPerCup: null,
  },
  outputs: {
    restingCalories: 393.64,
    totalCalories: 708.55,
    factor: 1.8,
    typeLabel: 'Dog (intact) - average activity',
    cupsPerDay: null,
    interpretation: 'RER 394 cal × 1.8 → 709 cal/day.',
  },
  prose:
    'A 10 kg intact dog at average activity has RER 393.64 cal and MER about 708.55 cal/day (RER 394 × 1.8 → 709 cal/day).',
} as const;
