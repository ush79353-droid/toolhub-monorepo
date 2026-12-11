/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BUN 20 mg/dL over creatinine 1 mg/dL',
  inputs: {
    bunText: '20',
    bunUnit: 'mg_dl_bun' as const,
    creatinineText: '1',
    creatinineUnit: 'mg_dl' as const,
  },
  outputs: {
    bunMgDl: 20,
    creatinineMgDl: 1,
    ratio: 20,
    bandLabel: 'Typical (10–20)',
    statusHeadline: 'BUN creatinine ratio',
    statusDetail:
      'BUN 20 mg/dL ÷ creatinine 1 mg/dL = 20 (Typical (10–20)). Educational only.',
  },
  prose:
    'With BUN 20 mg/dL and creatinine 1 mg/dL, the BUN/creatinine ratio is 20 (Typical (10–20)).',
} as const;
