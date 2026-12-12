/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UPCR from matching mg/dL protein and creatinine',
  inputs: {
    proteinText: '50',
    creatinineText: '100',
    creatinineUnit: 'mg_dl' as const,
  },
  outputs: {
    proteinMgDl: 50,
    creatinineMgDl: 100,
    upcrGg: 0.5,
    upcrMgG: 500,
    formattedGg: '0.5',
  },
  prose:
    'Urine protein 50 mg/dL and creatinine 100 mg/dL give a protein-creatinine ratio of 0.5 g/g (500 mg/g).',
} as const;
