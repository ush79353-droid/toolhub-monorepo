/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 m fence with 2 m post spacing',
  inputs: {
    lengthM: 8,
    postSpacingM: 2,
    heightM: 1.8,
    railsPerSection: 2,
    picketWidthM: 0.1,
    picketSpacingM: 0.02,
  },
  outputs: {
    posts: 5,
    sections: 4,
    postLengthM: 2.7,
    rails: 8,
    pickets: 67,
    interpretation:
      '5 posts (4 sections), 8 rails, 67 pickets; post length 2.7 m.',
  },
  prose:
    'An 8 m fence with 2 m post spacing and 1.8 m height needs 5 posts (4 sections), 8 rails, and 67 pickets, with post length 2.7 m.',
} as const;
