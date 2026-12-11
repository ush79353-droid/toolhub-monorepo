/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pounds per square foot to PSI',
  inputs: {
    source: 'psf' as const,
    psf: 144,
    psi: null,
  },
  outputs: {
    source: 'psf' as const,
    psf: 144,
    psi: 1,
    explanation: '144 psf ÷ 144 = 1 psi',
  },
  prose:
    '144 pounds per square foot equals 1 psi.',
} as const;
