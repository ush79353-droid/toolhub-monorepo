/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '7 kgf/cm² to PSI',
  inputs: {
    source: 'kgfCm2' as const,
    kgfCm2: 7,
    psi: null,
  },
  outputs: {
    source: 'kgfCm2',
    kgfCm2: 7,
    psi: 99.56340314984216,
    explanation: '7 kgf/cm² × 14.22334330712 ≈ 99.563403149842 psi',
  },
  prose:
    '7 kgf/cm² equals 99.56340314984216 psi.',
} as const;
