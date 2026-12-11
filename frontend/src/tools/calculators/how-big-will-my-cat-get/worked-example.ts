/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Kitten adult size from weight and age',
  inputs: {
    ageWeeks: 12,
    weightKg: 1.5,
  },
  outputs: {
    ageWeeks: 12,
    weightKg: 1.5,
    finalSizeKg: 4,
    interpretation: 'Projected adult size ≈ 4 kg from 1.5 kg at 12 weeks.',
  },
  prose:
    'A kitten weighing 1.5 kg at 12 weeks is projected to reach about 4 kg as an adult.',
} as const;
