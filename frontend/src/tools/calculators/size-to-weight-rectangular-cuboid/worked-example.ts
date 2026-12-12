/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Brick-sized cuboid at concrete density',
  inputs: {
    lengthCm: 9.2,
    widthCm: 5.7,
    heightCm: 20.3,
    densityKgM3: 2400,
  },
  outputs: {
    volumeCm3: 1064.532,
    volumeM3: 0.001064532,
    densityKgM3: 2400,
    weightKg: 2.554877,
    interpretation: '1064.53 cm³ → 2.555 kg at 2400 kg/m³.',
  },
  prose:
    'A 9.2×5.7×20.3 cm rectangular cuboid at 2400 kg/m³ has volume 1064.532 cm³ and weighs about 2.555 kg.',
} as const;
