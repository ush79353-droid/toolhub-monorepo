/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Official 10×19 inch U.S. flag proportions',
  inputs: {
    width: 10,
    length: 19,
    unit: 'in' as const,
  },
  outputs: {
    stripeHeight: 0.7692307692307693,
    unionHeight: 5.384615384615385,
    unionLength: 7.6,
    starDiameter: 0.616,
    starRowGap: 0.54,
    starColGap: 0.63,
    aspectRatio: 1.9,
    officialRatio: 1.9,
    ratioMatchesOfficial: true,
    proportionCoefficient: 1,
  },
  prose:
    'A U.S. flag 10 in high by 19 in long matches the official 10:19 proportion, with stripe height 0.7692307692307693 in, union height 5.384615384615385 in, union length 7.6 in, and star diameter 0.616 in.',
} as const;
