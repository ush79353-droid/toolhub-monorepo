/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Focal length from magnification 0.1 at 1000 mm',
  inputs: {
    magnification: 0.1,
    objectDistanceMm: 1000,
  },
  outputs: {
    focalLengthMm: 90.9090909091,
    display: '90.909 mm',
  },
  prose:
    'With magnification 0.1 and object distance 1000 mm, the thin-lens focal length is 90.9090909091 mm (90.909 mm).',
} as const;
