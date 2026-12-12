/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×3×5 cm ellipsoid prostate volume',
  inputs: {
    lengthCm: 4,
    heightCm: 3,
    widthCm: 5,
  },
  outputs: {
    volumeMl: 31.415926535897928,
    formatted: '31.42',
  },
  prose:
    'An ellipsoid prostate measuring 4×3×5 cm has volume 31.415926535897928 mL (31.42 mL displayed).',
} as const;
