/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Circular post hole 10 cm radius × 50 cm depth',
  inputs: {
    circDepthCm: 50,
    circRadiusCm: 10,
    postShape: 'circular' as const,
    wastePct: 7,
    postCount: 2,
  },
  outputs: {
    circVolumeM3: 0.015708,
    concreteVolumeM3: 0.033615,
    interpretation: 'circ 0.015708 m³ · concrete 0.033615 m³',
  },
  prose:
    'A circular hole 50 cm deep with radius 10 cm has volume 0.015708 m³; with 7% waste for 2 posts, concrete volume is 0.033615 m³.',
} as const;
