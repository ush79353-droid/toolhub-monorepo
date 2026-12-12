/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Symmetric crest: BVC 100 m, +2% to −2%, L=200 m',
  inputs: {
    elevationBvcM: 100,
    g1Percent: 2,
    g2Percent: -2,
    lengthM: 200,
  },
  outputs: {
    elevationPviM: 102,
    elevationEvcM: 100,
  },
  prose:
    'From BVC elevation 100 m with grades +2% and −2% over 200 m, PVI is 102 m and EVC is 100 m.',
} as const;