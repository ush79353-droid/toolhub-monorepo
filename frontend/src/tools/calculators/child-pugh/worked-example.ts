/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed Child–Pugh class B score',
  inputs: {
    bilirubin: 2,
    albumin: 2,
    inr: 1,
    ascites: 2,
    encephalopathy: 1,
  },
  outputs: {
    total: 8,
    childClass: 'B',
    disclaimer:
      'Educational modified Child–Pugh class (INR-based). Not a diagnosis, transplant recommendation, or individualized prognosis.',
  },
  prose:
    'With bilirubin 2, albumin 2, INR 1, ascites 2, and encephalopathy 1, the Child–Pugh total is 8 (class B).',
} as const;
