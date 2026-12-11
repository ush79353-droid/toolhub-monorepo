/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ft² flooded 1 ft deep',
  inputs: {
    areaFt2: 100,
    heightFt: 1,
  },
  outputs: {
    areaFt2: 100,
    heightFt: 1,
    volumeGal: 748.051948,
    galPerFt2: 7.480519,
    interpretation: '7.4805 US gal/ft² · 748.0519 US gal over 100 ft².',
  },
  prose:
    'A 100 ft² area filled to 1 ft deep holds 748.051948 US gallons, or 7.480519 US gal/ft².',
} as const;
