/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moderate-low activity calories for a 10 kg dog',
  inputs: {
    activityId: 'moderate_low' as const,
    weightKg: 10,
    energyKcalPer100g: null,
    days: null,
  },
  outputs: {
    kcalPerDay: 618.58,
    activityLabel: 'Moderate (low intensity): 1–3h/day',
    factor: 110,
    gramsPerDay: null,
    gramsForDays: null,
    interpretation: '≈ 619 kcal/day (110 × kg^0.75).',
  },
  prose:
    'A 10 kg dog at moderate low-intensity activity needs about 618.58 kcal/day (110 × kg^0.75, ≈ 619 kcal/day).',
} as const;
