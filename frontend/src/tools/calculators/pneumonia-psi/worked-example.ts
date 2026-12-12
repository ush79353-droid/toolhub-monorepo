/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PSI/PORT for a 60-year-old man with neoplasm',
  inputs: {
    sex: 'male' as const,
    ageYears: 60,
    neoplasm: true,
  },
  outputs: {
    totalPoints: 90,
    riskClass: 'III' as const,
    classIPathway: false,
    formattedPoints: '90',
  },
  prose:
    'A 60-year-old man with neoplasm scores 90 PSI/PORT points (age 60 + neoplasm 30) and falls in risk class III.',
} as const;
