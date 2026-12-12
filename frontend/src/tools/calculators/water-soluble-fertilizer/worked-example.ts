/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 ppm nitrogen in 2 L with 20-20-20',
  inputs: {
    desiredElement: 'N' as const,
    targetPpm: '100',
    volumeL: '2',
    labelType: 'npk' as const,
    labelN: '20',
    labelP: '20',
    labelK: '20',
  },
  outputs: {
    fertilizerRateMgPerL: 500,
    fertilizerWeightG: 1,
    elementalSum: 45.33,
  },
  prose:
    'To deliver 100 ppm nitrogen using 20-20-20 soluble fertilizer, mix at 500 mg/L; for 2 L you need about 1 g of product (elemental sum ≈ 45.33%).',
} as const;