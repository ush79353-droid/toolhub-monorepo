/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal albumin leaves corrected calcium unchanged',
  inputs: {
    calciumText: '10',
    calciumUnit: 'mg_dl' as const,
    albuminText: '4',
    albuminUnit: 'g_dl' as const,
    resultUnit: 'mg_dl' as const,
  },
  outputs: {
    calciumMgDl: 10,
    albuminGDl: 4,
    correctedMgDl: 10,
    correctedDisplay: 10,
    formattedCorrected: '10',
  },
  prose:
    'With serum calcium 10 mg/dL and albumin 4 g/dL, Payne-adjusted corrected calcium is 10 mg/dL.',
} as const;
