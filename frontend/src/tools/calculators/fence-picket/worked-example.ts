/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200 ft fence picket count',
  inputs: {
    lengthM: 60.96,
    picketWidthM: 0.127,
    picketSpacingM: 0.0254,
    extras: null,
  },
  outputs: {
    pickets: 400,
    posts: null,
    sections: null,
    postLengthM: null,
    rails: null,
    concreteVolumeM3: null,
    interpretation: '400 pickets for the fence length.',
  },
  prose:
    'A 200 ft (60.96 m) fence with 5 in pickets and 1 in gaps needs 400 pickets.',
} as const;
