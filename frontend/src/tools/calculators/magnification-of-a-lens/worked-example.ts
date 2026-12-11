/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Converging lens beyond 2f',
  inputs: {
    focalLengthMm: 50,
    objectDistanceMm: 150,
  },
  outputs: {
    imageDistanceMm: 75,
    magnification: -0.5,
    imageType: 'real',
    orientation: 'inverted',
    sizeClass: 'reduced',
  },
  prose:
    'With focal length 50 mm and object distance 150 mm, the image forms at 75 mm with magnification −0.5 (real, inverted, reduced).',
} as const;
