/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Depression angle from 1.5 m vertical and 3 m horizontal',
  inputs: {
    verticalM: 1.5,
    horizontalM: 3,
  },
  outputs: {
    verticalM: 1.5,
    horizontalM: 3,
    angleDeg: 26.565051,
    solvedField: 'angleDeg' as const,
    interpretation: 'θ ≈ 26.565° for V=1.5 m and H=3 m.',
  },
  prose:
    'A vertical drop of 1.5 m over a horizontal distance of 3 m gives an angle of depression of about 26.565°.',
} as const;
