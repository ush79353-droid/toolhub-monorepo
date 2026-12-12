/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×8 m roof at 2:12 pitch',
  inputs: {
    lengthM: 10,
    widthM: 8,
    pitchX12: 2,
    bundleCoverageM2: 2.3,
    bundleSize: 29,
  },
  outputs: {
    footprintM2: 80,
    multiplier: 1.013794,
    roofAreaM2: 81.1035,
    roofSquares: 8.729908,
    bundles: 36,
    shingles: 1044,
    interpretation: '81.1 m² (8.73 sq) → 36 bundles / 1044 shingles.',
  },
  prose:
    'A 10 m by 8 m footprint at 2:12 pitch has about 81.1035 m² of roof area (8.729908 squares), needing 36 bundles or 1,044 shingles.',
} as const;
