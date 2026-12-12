/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Oval pool 10×4 m at 1 m depth',
  inputs: {
    shape: 'oval' as const,
    lengthM: 10,
    widthM: 4,
    depth1M: 1,
    depth2M: 1,
  },
  outputs: {
    areaM2: 31.415927,
    avgDepthM: 1,
    volumeL: 31415.9265,
  },
  prose:
    'An oval pool 10 m by 4 m with average depth 1 m has a surface area of 31.415927 m² and holds 31,415.9265 L.',
} as const;
