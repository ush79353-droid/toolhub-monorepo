/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PSA density from ellipsoid prostate volume',
  inputs: {
    lengthCm: 4,
    widthCm: 3,
    heightCm: 5,
    psaNgMl: 3.1416,
  },
  outputs: {
    volumeMl: 31.415926535897928,
    density: 0.1000002338434997,
    formattedDensity: '0.10',
  },
  prose:
    'A 4×3×5 cm ellipsoid prostate (about 31.415927 mL) with serum PSA 3.1416 ng/mL gives PSA density 0.10 ng/mL².',
} as const;
