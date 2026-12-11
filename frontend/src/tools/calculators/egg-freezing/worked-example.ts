/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 35 with 10 mature eggs',
  inputs: {
    ageYears: 35,
    matureEggs: 10,
  },
  outputs: {
    probabilityAtLeastOne: 0.689080688911275,
    percentDisplay: '69',
  },
  prose:
    'At age 35 with 10 mature eggs, the modeled chance of at least one live birth is about 69%.',
} as const;
