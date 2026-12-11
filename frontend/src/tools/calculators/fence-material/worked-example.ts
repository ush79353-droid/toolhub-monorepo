/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ft fence picket takeoff',
  inputs: {
    lengthM: 30.48,
    postSpacingM: 2.5,
    heightM: 1.8,
    railsPerSection: 2,
    picketWidthM: 0.1397,
    picketSpacingM: 0.0635,
    footingShape: 'cuboid' as const,
    postWidthM: 0.15,
    postThicknessM: 0.15,
    postDiameterM: 0.15,
  },
  outputs: {
    posts: 14,
    sections: 13,
    postLengthM: 2.7,
    rails: 26,
    pickets: 150,
    concreteVolumeM3: 2.268,
    interpretation: '14 posts, 26 rails, 150 pickets, 2.268 m³ concrete.',
  },
  prose:
    'A 100 ft (30.48 m) fence with 5.5 in pickets and 2.5 in gaps needs 150 pickets, 14 posts, 26 rails, and 2.268 m³ of concrete.',
} as const;
