/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female OST low-risk example',
  inputs: {
    sex: 'female' as const,
    ageYears: '57',
    weight: '68',
    weightUnit: 'kg' as const,
  },
  outputs: {
    ostScore: 2.2,
    formattedOstScore: '2.2',
    femaleRiskBand: 'low' as const,
    riskBandLabel: 'Low risk',
  },
  prose:
    'A 57-year-old woman weighing 68 kg has an OST score of 2.2, which maps to low risk on the postmenopausal three-tier table.',
} as const;
