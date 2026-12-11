/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 6 MPa gauge to psig',
  inputs: {
    source: 'MPa' as const,
    MPa: 6,
    psig: null,
  },
  outputs: {
    MPa: 6,
    psig: 870.2264263812554,
    explanation: '6 MPa(g) × 145.037737730209 ≈ 870.226426381255 psig',
    psigDisplay: '870.226426381255',
  },
  prose:
    '6 MPa gauge converts to about 870.226426381255 psig.',
} as const;
