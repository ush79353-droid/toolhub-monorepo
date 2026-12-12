/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×4 in cuboid post, 3 ft bury depth',
  inputs: {
    shape: 'cuboid' as const,
    widthM: 0.1016,
    thicknessM: 0.1016,
    depthM: 0.9144,
    postCount: 1,
  },
  outputs: {
    postVolumeM3: 0.00943895,
    holeVolumeM3: 0.08495054,
    concretePerPostM3: 0.07551159,
    concreteTotalM3: 0.07551159,
    interpretation: '0.075512 m³/post × 1 = 0.075512 m³.',
  },
  prose:
    'A 4×4 in cuboid post buried 3 ft deep needs about 0.07551159 m³ of concrete per post (hole section 3× the post).',
} as const;
