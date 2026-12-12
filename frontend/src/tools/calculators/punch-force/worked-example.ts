/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Circular hole in Al6061-O sheet',
  inputs: {
    perimeterMm: 31.42,
    thicknessMm: 1.5,
    shearMpa: 82.7,
  },
  outputs: {
    forceN: 3897.65,
    forceKN: 3.8977,
    shearedAreaMm2: 47.13,
  },
  prose:
    'Punching a 31.42 mm perimeter through 1.5 mm Al6061-O (82.7 MPa shear) requires about 3897.65 N (3.8977 kN).',
} as const;
