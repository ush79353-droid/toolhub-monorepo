/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FENa from matched serum and urine labs',
  inputs: {
    serumCreatinineText: '2',
    serumSodiumText: '140',
    urineCreatinineText: '100',
    urineSodiumText: '70',
  },
  outputs: {
    serumCreatinineMgDl: 2,
    serumSodiumMmolL: 140,
    urineCreatinineMgDl: 100,
    urineSodiumMmolL: 70,
    fenaPercent: 1,
    bandLabel: '1–2%',
    statusHeadline: 'FENa 1%',
  },
  prose:
    'With serum creatinine 2 mg/dL, serum sodium 140 mmol/L, urine creatinine 100 mg/dL, and urine sodium 70 mmol/L, FENa is 1% (1–2% band).',
} as const;
