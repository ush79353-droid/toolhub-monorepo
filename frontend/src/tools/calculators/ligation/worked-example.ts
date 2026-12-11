/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Insert mass at 3:1 molar ratio',
  inputs: {
    insertLengthKb: 1,
    vectorLengthKb: 3,
    vectorMassNg: 50,
    ratio: 3 as const,
  },
  outputs: {
    insertMassNg: 50,
  },
  prose:
    'For a 1 kb insert into a 3 kb vector with 50 ng vector mass at a 3:1 insert:vector ratio, the insert mass is 50 ng.',
} as const;
