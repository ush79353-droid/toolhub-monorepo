/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Nikon APS-C crop factor and 50 mm equivalent',
  inputs: {
    widthMm: 23.5,
    heightMm: 15.6,
    mode: 'to-equivalent' as const,
    actualFocalMm: 50,
    aperture: 2.8,
  },
  outputs: {
    diagonalMm: 28.2065595208,
    cropFactor: 1.5339203377,
    cropFactorDisplay: '1.53×',
    equivalentFocalMm: 76.696016885,
    equivalentAperture: 4.29497694556,
    explanation:
      '50 mm × 1.53× ≈ 76.696 mm full-frame equivalent (FOV). Physical focal length and exposure f-number are unchanged.',
  },
  prose:
    'A 23.5×15.6 mm sensor has crop factor 1.53×, so a 50 mm lens is about 76.696 mm full-frame equivalent (f/2.8 → ~f/4.295 DOF-eq).',
} as const;
