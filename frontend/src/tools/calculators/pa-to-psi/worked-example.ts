/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 Pa to psi',
  inputs: {
    source: 'Pa' as const,
    Pa: 1000,
    psi: null,
  },
  outputs: {
    Pa: 1000,
    psi: 0.14503773773020923,
    explanation: '1000 Pa ÷ 6894.757293168361 ≈ 0.14503773773021 psi',
    psiDisplay: '0.14503773773021',
  },
  prose:
    '1000 pascals converts to about 0.14503773773021 psi.',
} as const;
