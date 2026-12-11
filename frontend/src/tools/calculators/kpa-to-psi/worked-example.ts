/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 100 kPa to psi',
  inputs: {
    source: 'kPa' as const,
    kPa: 100,
    psi: null,
  },
  outputs: {
    source: 'kPa' as const,
    kPa: 100,
    psi: 14.503773773020923,
    explanation: '100 kPa × 0.14503773773021 ≈ 14.503773773021 psi',
  },
  prose:
    'Converting 100 kPa gives 14.503773773020923 psi (100 kPa × 0.14503773773021 ≈ 14.503773773021 psi).',
} as const;
