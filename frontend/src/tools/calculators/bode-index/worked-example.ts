/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum BODE Index (BMI ≤21, FEV1 ≤35%, walk ≤149 m, mMRC 4)',
  inputs: {
    bmiOver21: false,
    fev1: 'le35' as const,
    walk: 'le149' as const,
    mmrc: '4' as const,
  },
  outputs: {
    score: 10,
    points: {
      bmi: 1,
      fev1: 3,
      walk: 3,
      mmrc: 3,
    },
  },
  prose:
    'With BMI ≤21, FEV1 ≤35% predicted, 6-minute walk ≤149 m, and mMRC 4, the BODE Index score is 10/10 (B1 O3 D3 E3).',
} as const;
