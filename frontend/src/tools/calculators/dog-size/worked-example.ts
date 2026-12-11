/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8-week puppy at 4 kg',
  inputs: {
    ageWeeks: 8,
    weightKg: 4,
  },
  outputs: {
    ageWeeks: 8,
    weightKg: 4,
    adultWeightKg: 26,
    adultWeightLowKg: 23.4,
    adultWeightHighKg: 28.6,
    interpretation:
      'Estimated adult weight ≈ 26 kg (about 23.4–28.6 kg).',
  },
  prose:
    'An 8-week-old puppy weighing 4 kg is estimated to reach about 26 kg as an adult (about 23.4–28.6 kg).',
} as const;
