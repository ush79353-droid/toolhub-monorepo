/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FEUrea fixture 120/20 urea and 100/2 creatinine',
  inputs: {
    serumCreatinineText: '2',
    serumCreatinineUnit: 'mg_dl' as const,
    serumUreaText: '20',
    serumUreaUnit: 'mg_dl_urea' as const,
    urineCreatinineText: '100',
    urineCreatinineUnit: 'mg_dl' as const,
    urineUreaText: '120',
    urineUreaUnit: 'mg_dl_urea' as const,
  },
  outputs: {
    serumCreatinineMgDl: 2,
    serumUreaMgDl: 20,
    urineCreatinineMgDl: 100,
    urineUreaMgDl: 120,
    feureaPercent: 12,
    bandLabel: '≤35%',
    statusHeadline: 'FEUrea 12%',
  },
  prose:
    'With urine/serum urea 120/20 mg/dL and creatinine 100/2 mg/dL, FEUrea is 12% (≤35% band).',
} as const;
