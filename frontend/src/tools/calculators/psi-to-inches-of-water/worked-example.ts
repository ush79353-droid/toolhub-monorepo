/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 psi to inches of water at 4°C',
  inputs: {
    source: 'psi' as const,
    psi: 8,
    inH2O: null,
  },
  outputs: {
    psi: 8,
    inH2O: 221.43923768162497,
    formattedInH2O: '221.439237681625',
  },
  prose:
    '8 psi equals about 221.439237681625 inH₂O at the 4°C water-column convention.',
} as const;
