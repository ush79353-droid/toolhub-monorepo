/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ACR from albumin and creatinine',
  inputs: {
    albuminText: '8',
    creatinineText: '110',
    creatinineUnit: 'mg_dl' as const,
  },
  outputs: {
    albuminMgDl: 8,
    creatinineMgDl: 110,
    acrMgPerG: 72.7,
    category: 'A2',
  },
  prose:
    'With urine albumin 8 mg/dL and creatinine 110 mg/dL, ACR is 72.7 mg/g (A2 — moderately increased).',
} as const;
