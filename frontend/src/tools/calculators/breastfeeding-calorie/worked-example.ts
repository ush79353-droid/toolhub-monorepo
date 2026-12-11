/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult sedentary lactation 0–6 months energy needs',
  inputs: {
    state: 'lactation_0_6',
    age: '30',
    height: '165',
    heightUnit: 'cm',
    weight: '65',
    weightUnit: 'kg',
    activity: 'sedentary',
  },
  outputs: {
    ageYears: 30,
    heightMeters: 1.65,
    weightKg: 65,
    activityId: 'sedentary',
    activityLabel: 'Little/no exercise',
    paCoefficient: 1,
    ageBand: 'adult',
    stateId: 'lactation_0_6',
    stateLabel: 'Lactation 0–6 months',
    energyAdditionKcal: 330,
    nonPregnantEerKcal: 1952.9999999999998,
    dailyEnergyNeedsKcal: 2283,
    formattedDailyEnergyNeeds: '2,283',
  },
  prose:
    'A 30-year-old sedentary woman at 165 cm and 65 kg in lactation months 0–6 has estimated daily energy needs of 2,283 kcal.',
} as const;
