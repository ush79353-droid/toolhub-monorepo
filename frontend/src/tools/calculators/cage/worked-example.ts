/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All CAGE answers No',
  inputs: {
    cutDown: false,
    annoyed: false,
    guilty: false,
    eyeOpener: false,
  },
  outputs: {
    score: 0,
    screenBand: 'low' as const,
    statusHeadline: 'Your result is 0 points.',
    statusDetail: 'You probably do not have an alcohol problem.',
  },
  prose:
    'With all four CAGE answers No, the score is 0 points (low band): you probably do not have an alcohol problem.',
} as const;
