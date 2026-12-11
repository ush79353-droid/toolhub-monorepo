/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Salmon serving mercury vs weekly limit',
  inputs: {
    fishId: 'salmon',
    mercuryPpm: '0.048',
    servingG: '85',
    weightKg: '70',
  },
  outputs: {
    fishName: 'Salmon',
    mercuryPpm: 0.048,
    mercuryPerServingUg: 4.08,
    weeklySafeLimitUg: 49,
    percentOfWeeklyLimit: 8.3,
    interpretation:
      'One 85 g serving of Salmon ≈ 4.1 µg Hg — 8.3% of a 49 µg weekly reference for 70 kg.',
  },
  prose:
    'One 85 g serving of salmon at 0.048 ppm mercury delivers 4.08 µg Hg, which is 8.3% of the 49 µg weekly reference for a 70 kg person.',
} as const;
