/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FiO₂ 50%, MAP 10, PaO₂ 100 mmHg',
  inputs: {
    fio2Percent: 50,
    map: 10,
    mapUnit: 'cmH2O' as const,
    pao2: 100,
    pao2Unit: 'mmHg' as const,
  },
  outputs: {
    pfRatio: 200,
    oi: 5,
    formattedPf: '200',
    formattedOi: '5',
  },
  prose:
    'With FiO₂ 50%, MAP 10 cmH₂O, and PaO₂ 100 mmHg, the P/F ratio is 200 and the oxygenation index is 5.',
} as const;
