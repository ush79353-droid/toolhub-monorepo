/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult 20 kg dog daily BARF mix',
  inputs: {
    lifeStage: 'adult' as const,
    ageMonths: '13',
    bodyWeightKg: '20',
    customMix: false,
    muscle: '0.7',
    bone: '0.1',
    liver: '0.05',
    organ: '0.05',
    veggie: '0.07',
    seeds: '0.02',
    fruits: '0.01',
  },
  outputs: {
    dailyFoodKg: 0.5,
    massPercent: 0.025,
    muscleKg: 0.35,
    boneKg: 0.05,
    liverKg: 0.025,
    organKg: 0.025,
    veggieKg: 0.035,
    seedsKg: 0.01,
    fruitsKg: 0.005,
    interpretation: 'Feed about 0.5 kg/day (2.5% of body weight).',
  },
  prose:
    'An adult 20 kg dog needs about 0.5 kg/day of raw food (2.5% of body weight), including 0.35 kg muscle meat.',
} as const;
