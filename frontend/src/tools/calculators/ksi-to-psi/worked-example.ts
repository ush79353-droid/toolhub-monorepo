/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 ksi to psi',
  inputs: {
    source: 'ksi' as const,
    ksi: 5,
    psi: null,
  },
  outputs: {
    source: 'ksi' as const,
    ksi: 5,
    psi: 5000,
    explanation: '5 ksi × 1000 = 5000 psi',
  },
  prose:
    'Converting 5 ksi gives 5000 psi (5 ksi × 1000 = 5000 psi).',
} as const;
