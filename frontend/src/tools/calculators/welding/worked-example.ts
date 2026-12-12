/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single transverse fillet weld capacity',
  inputs: {
    weldType: 'transverse_single' as const,
    lengthMm: 100,
    sizeMm: 5,
    tensileMpa: 70,
  },
  outputs: {
    strengthN: 24745,
    strengthKN: 24.745,
    interpretation: '24.745 kN weld capacity.',
  },
  prose:
    'A single transverse fillet weld 100 mm long with leg size 5 mm at 70 MPa tensile strength has an estimated capacity of 24.745 kN (24,745 N).',
} as const;