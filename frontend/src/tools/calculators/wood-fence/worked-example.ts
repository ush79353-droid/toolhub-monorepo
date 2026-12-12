/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 m run with 10 cm pickets',
  inputs: {
    lengthM: 2,
    postSpacingM: 2.5,
    heightM: 1.5,
    railsPerSection: 2,
    picketWidthM: 0.1,
    picketSpacingM: 0.02,
  },
  outputs: {
    posts: 2,
    sections: 1,
    postLengthM: 2.25,
    rails: 2,
    pickets: 17,
    interpretation: '2 posts · 1 sections · 2 rails · 17 pickets.',
  },
  prose:
    'A 2 m fence at 1.5 m height with 2.5 m post spacing needs 2 posts, 2 rails, and 17 pickets (post length 2.25 m).',
} as const;