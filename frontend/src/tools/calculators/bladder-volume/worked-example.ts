/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5×4×3 cm ellipsoid bladder volume',
  inputs: {
    dim1Cm: 5,
    dim2Cm: 4,
    dim3Cm: 3,
    coefficient: 0.81,
  },
  outputs: {
    volumeMl: 48.6,
    formattedVolumeMl: '48.6',
  },
  prose:
    'A 5 × 4 × 3 cm bladder measured as an ellipsoid (coefficient 0.81) has a volume of 48.6 mL.',
} as const;
