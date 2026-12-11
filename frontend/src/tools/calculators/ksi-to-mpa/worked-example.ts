/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 ksi to MPa',
  inputs: {
    source: 'ksi' as const,
    ksi: 5,
    mpa: null,
  },
  outputs: {
    source: 'ksi' as const,
    ksi: 5,
    mpa: 34.4737864658418,
    explanation: '5 ksi × 6.894757293168 ≈ 34.473786465842 MPa',
  },
  prose:
    'Converting 5 ksi gives 34.4737864658418 MPa (5 ksi × 6.894757293168 ≈ 34.473786465842 MPa).',
} as const;
