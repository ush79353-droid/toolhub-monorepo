/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PaO₂ 80 mmHg on FiO₂ 40%',
  inputs: {
    pao2: 80,
    pao2Unit: 'mmHg' as const,
    fio2: 40,
    fio2Unit: '%' as const,
    resultUnit: 'mmHg' as const,
  },
  outputs: {
    ratioMmHg: 200,
    ratioDisplay: 200,
    formattedRatio: '200 mmHg',
  },
  prose:
    'With PaO₂ 80 mmHg and FiO₂ 40%, the PaO₂/FiO₂ ratio is 200 mmHg.',
} as const;
