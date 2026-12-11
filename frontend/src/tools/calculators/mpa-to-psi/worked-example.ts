/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 MPa to psi',
  inputs: {
    source: 'MPa' as const,
    MPa: 1,
    psi: null,
  },
  outputs: {
    MPa: 1,
    psi: 145.03773773020922,
    explanation: '1 MPa × 145.037737730209 ≈ 145.037737730209 psi',
    psiDisplay: '145.037737730209',
  },
  prose:
    '1 MPa converts to about 145.037737730209 psi.',
} as const;
