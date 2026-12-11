/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Max Centor/McIsaac score (age 3–14)',
  inputs: {
    fever: true,
    tonsillarExudate: true,
    tenderNodes: true,
    coughAbsent: true,
    ageBand: '3-14' as const,
  },
  outputs: {
    total: 5,
    bandLabel:
      '≥3 — higher probability range in McIsaac literature (educational)',
    disclaimer:
      'Modified Centor (McIsaac) score is an educational prediction rule for group A strep pharyngitis risk. It does not diagnose infection, prescribe antibiotics, or replace clinical assessment and appropriate testing.',
  },
  prose:
    'With fever, exudate, tender nodes, no cough, and age 3–14, the Modified Centor (McIsaac) score is 5 (≥3 higher-probability band).',
} as const;
