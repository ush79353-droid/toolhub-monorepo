/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni genome copy-number sample',
  inputs: {
    concentrationNgPerUl: 150,
    templateLengthBp: 4_700_000,
    baseWeightDa: 660,
    resultExponent: 7,
    pcrCycles: null,
  },
  outputs: {
    copiesPerUl: 29119922.63056093,
    displayMantissa: 2.911992,
    resultExponent: 7,
    pcrCopiesAfter: null,
    interpretation: '≈ 2.912 × 10^7 copies/µL (29119923 copies/µL).',
  },
  prose:
    'At 150 ng/µL of a 4,700,000 bp template (w=660 Da), there are about 2.912 × 10^7 copies/µL (29119922.63056093 copies/µL).',
} as const;
