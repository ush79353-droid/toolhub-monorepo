/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog at medium activity',
  inputs: {
    weightKg: 10,
    activity: 'medium' as const,
  },
  outputs: {
    weightKg: 10,
    activity: 'medium' as const,
    activityFactorMlPerKg: 50,
    dailyWaterMl: 500,
    interpretation: '≈ 500 mL/day (50 mL/kg × 10 kg, medium activity).',
  },
  prose:
    'A 10 kg dog at medium activity needs about 500 mL of water per day (50 mL/kg × 10 kg).',
} as const;
