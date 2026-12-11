/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Measured FEV1/FVC ratio 3 L / 4 L',
  inputs: {
    mode: 'real' as const,
    fev1: 3,
    fvc: 4,
    volumeUnit: 'L' as const,
    study: 'american1999' as const,
    sex: 'female' as const,
    ageYears: null,
    ethnicity: 'caucasian' as const,
    heightCm: null,
  },
  outputs: {
    ratioPercent: 75,
    formattedRatio: '75%',
    explanation:
      'Measured Tiffeneau index = 100 × FEV1 / FVC = 75%. Fixed 0.70 cut-offs are population teaching points only — not this tool’s diagnosis.',
  },
  prose:
    'A measured FEV1 of 3 L and FVC of 4 L give a Tiffeneau index of 75%.',
} as const;
