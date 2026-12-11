/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Continuous MIPI without Ki-67',
  inputs: {
    ageYearsText: '60',
    ecog: 'zero_one' as const,
    serumLdhText: '160',
    ldhUlnText: '160',
    wbcThousandPerUlText: '7',
    knowKi67: false,
    ki67PercentText: '',
  },
  outputs: {
    score: 5.7327005889853915,
    formattedScore: '5.73',
    variant: 'mipi' as const,
    riskGroup: 'intermediate' as const,
    riskGroupLabel: 'MIPI intermediate risk (5.7–<6.2)',
  },
  prose:
    'A 60-year-old with ECOG 0–1, LDH 160 U/l (ULN 160), and WBC 7 ×1000/µl has a continuous MIPI score of 5.73 (intermediate risk).',
} as const;
