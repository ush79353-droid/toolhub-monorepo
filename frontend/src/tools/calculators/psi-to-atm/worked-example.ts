/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 psi to atmospheres',
  inputs: {
    source: 'psi' as const,
    psi: 100,
    atm: null,
  },
  outputs: {
    psi: 100,
    atm: 6.804596390987773,
    formattedAtm: '6.804596390988',
  },
  prose:
    '100 psi equals about 6.804596390988 atm.',
} as const;
