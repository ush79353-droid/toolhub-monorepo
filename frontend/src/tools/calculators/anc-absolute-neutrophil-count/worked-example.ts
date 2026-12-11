/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'WBC 5 with 40% segs and 2% bands',
  inputs: {
    wbcText: '5',
    segsPercentText: '40',
    bandsPercentText: '2',
  },
  outputs: {
    absoluteCount: 2.1,
    absoluteCountPerLiter: 2.1,
    display: '2.1',
    statusDetail:
      'ANC = 5 × ((40 + 2) ÷ 100) = 5 × (42 ÷ 100) = 2.1 ×10³/µL (2.1 ×10⁹/L).',
  },
  prose:
    'With WBC 5 ×10³/µL, 40% segs, and 2% bands, the absolute neutrophil count is 2.1 ×10³/µL (equivalent to 2.1 ×10⁹/L).',
} as const;
