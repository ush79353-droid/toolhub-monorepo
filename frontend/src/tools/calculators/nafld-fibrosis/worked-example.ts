/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NFS for age 50, BMI 30, no diabetes',
  inputs: {
    ageYears: 50,
    height: 1.8,
    heightUnit: 'm' as const,
    weight: 97.2,
    weightUnit: 'kg' as const,
    ifgOrDiabetes: false,
    ast: 40,
    alt: 40,
    platelets: 200,
    albumin: 4,
    albuminUnit: 'g/dL' as const,
  },
  outputs: {
    score: -1.255,
    formattedScore: '-1.255',
    bmi: 30,
    band: 'indeterminate',
    interpretation:
      'NFS -1.455 to 0.676: indeterminate — cannot reliably exclude or confirm advanced fibrosis.',
  },
  prose:
    'For age 50, height 1.8 m, weight 97.2 kg (BMI 30), AST 40, ALT 40, platelets 200, and albumin 4 g/dL without diabetes, the NAFLD Fibrosis Score is -1.255 (indeterminate).',
} as const;
