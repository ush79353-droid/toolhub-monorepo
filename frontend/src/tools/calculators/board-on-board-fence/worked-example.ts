/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 ft board-on-board section · 5.5 in pickets · 1.5 in overlap',
  inputs: {
    fenceLengthM: 2.4384,
    postSpacingM: 2.4384,
    fenceHeightM: 1.8288,
    postLengthM: 2.4384,
    railsPerSection: 3,
    picketWidthM: 0.1397,
    picketOverlapM: 0.0381,
  },
  outputs: {
    sections: 1,
    posts: 2,
    rails: 3,
    pickets: 24,
    recommendedOverlapM: 0.033528,
    postLengthTotalM: 4.877,
  },
  prose:
    'An 8 ft fence section with 5.5 in pickets and 1.5 in overlap needs 1 section, 2 posts, 3 rails, and 24 board-on-board pickets (recommended overlap ≈ 0.033528 m).',
} as const;
