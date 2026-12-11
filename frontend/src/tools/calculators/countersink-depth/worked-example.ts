/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Countersink depth from diameter and angle',
  inputs: {
    diameterCm: 500,
    angleDeg: 36,
  },
  outputs: {
    diameterCm: 500,
    angleDeg: 36,
    depthCm: 769.420884,
    solvedField: 'depthCm',
  },
  prose:
    'A countersink diameter of 500 cm at an included angle of 36° has a depth of 769.420884 cm.',
} as const;
