/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ssDNA A260 concentration',
  inputs: {
    absorbance: 1,
    pathlengthCm: 1,
    dilutionFactor: 1,
    conversionFactor: 33,
  },
  outputs: {
    concentrationUgPerMl: 33,
    conversionFactor: 33,
    interpretation: '≈ 33 µg/mL (A=1, l=1 cm, CF=33, DF=1).',
  },
  prose:
    'With A260=1, pathlength 1 cm, CF=33, and DF=1, ssDNA concentration is 33 µg/mL.',
} as const;
