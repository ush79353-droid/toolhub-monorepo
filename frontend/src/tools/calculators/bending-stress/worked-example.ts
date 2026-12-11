/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Square section Omni FAQ',
  inputs: {
    shape: 'square' as const,
    sideM: 0.1,
    widthM: 0,
    heightM: 0,
    diameterM: 0,
    momentNm: 200,
  },
  outputs: {
    ixM4: 0.000008333333333333335,
    cM: 0.05,
    sxM3: 0.0001666666666666667,
    sigmaMaxMPa: 1.2,
  },
  prose:
    'A 0.10 m square section under a 200 N·m bending moment has σ_max = 1.2 MPa.',
} as const;
