/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangle pond 4×3×0.6 m',
  inputs: {
    shape: 'rectangle' as const,
    lengthM: 4,
    widthM: 3,
    depthM: 0.6,
    overlapM: 0.5,
  },
  outputs: {
    pondAreaM2: 12,
    volumeL: 7200,
    linerLengthM: 6.2,
    linerWidthM: 5.2,
    linerAreaM2: 32.24,
  },
  prose:
    'A rectangular pond 4 m by 3 m and 0.6 m deep with 0.5 m liner overlap holds 7,200 L (12 m² surface) and needs a 6.2 m × 5.2 m liner (32.24 m²).',
} as const;
