/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Below tree: 10 m, 45° to top and base',
  inputs: {
    method: 'trigonometry' as const,
    location: 'below' as const,
    distanceM: '10',
    angleToTreetopDeg: '45',
    angleToBaseDeg: '45',
    humanHeightM: '',
    humanShadowM: '',
    treeShadowM: '',
  },
  outputs: {
    heightM: 20,
    eyeLevelM: 10,
    interpretation: 'Tree height ≈ 20 m (below trigonometry).',
  },
  prose:
    'Standing below a tree 10 m away with 45° angles to the treetop and base, estimated height is 20 m (eye level 10 m).',
} as const;
