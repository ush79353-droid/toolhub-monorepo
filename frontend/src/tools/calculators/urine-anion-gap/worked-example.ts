/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Urine Na⁺, K⁺, and Cl⁻ worksheet',
  inputs: {
    sodiumText: '40',
    potassiumText: '20',
    chlorideText: '80',
  },
  outputs: {
    urineAnionGap: -20,
    formattedGap: '-20',
  },
  prose:
    'With urine sodium 40, potassium 20, and chloride 80 mEq/L, the urine anion gap is −20 mEq/L.',
} as const;