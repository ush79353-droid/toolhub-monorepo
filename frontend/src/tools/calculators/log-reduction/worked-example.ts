/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2-log CFU reduction',
  inputs: {
    initialMantissa: 1,
    initialExponent: 7,
    finalMantissa: 1,
    finalExponent: 5,
  },
  outputs: {
    initialCfu: 10000000,
    finalCfu: 100000,
    logReduction: 2,
    percentageReduction: 99,
    interpretation: 'Log reduction 2; percentage reduction 99%.',
  },
  prose:
    'Reducing CFU from 1×10^7 to 1×10^5 is a 2-log reduction, equal to a 99% percentage reduction.',
} as const;
