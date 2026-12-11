/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-year-old boy BP percentile classification',
  inputs: {
    ageMonths: 120,
    sex: 'male' as const,
    heightCm: 140,
    systolic: 115,
    diastolic: 75,
  },
  outputs: {
    heightBin: 50,
    heightPercentile: 58.3,
    systolicPercentile: 94.1,
    diastolicPercentile: 92.1,
    overallCategory: 'elevated',
    classificationMethod: 'percentile',
  },
  prose:
    'A 10-year-old boy (120 months) who is 140 cm tall with BP 115/75 mmHg has height near the 50th AAP column, SBP and DBP percentiles of 94.1 and 92.1, and an overall elevated classification by percentile method.',
} as const;
