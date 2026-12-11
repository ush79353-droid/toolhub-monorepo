/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Percentage from obtained and possible marks',
  inputs: {
    obtained: 85,
    possible: 100,
  },
  outputs: {
    percentage: 85,
  },
  prose:
    'A score of 85 out of 100 is 85%.',
} as const;
