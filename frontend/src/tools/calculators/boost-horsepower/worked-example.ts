/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200 hp engine with 6 psi boost',
  inputs: {
    originalHp: 200,
    boostPsi: 6,
    atmPsi: 14.7,
  },
  outputs: {
    boostedHorsepowerHp: 281.6326530612245,
    pressureRatio: 1.4081632653061225,
    horsepowerGainHp: 81.63265306122452,
    percentageIncrease: 40.81632653061226,
  },
  prose:
    'A 200 hp engine at 6 psi boost and 14.7 psi atmospheric pressure reaches about 281.6326530612245 hp (pressure ratio 1.4081632653061225).',
} as const;
