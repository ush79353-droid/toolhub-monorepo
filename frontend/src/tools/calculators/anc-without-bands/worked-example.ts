/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ANC from WBC and neutrophil percent',
  inputs: {
    wbcText: '5',
    labReportMode: 'neut' as const,
    primaryPercentText: '40',
    bandsPercentText: '',
  },
  outputs: {
    ancCellsPerMicroliter: 2000,
    combinedNeutrophilPercent: 40,
    statusHeadline: 'Absolute neutrophil count',
    statusDetail: 'ANC = 5 × 1,000 × (40 ÷ 100) = 2,000 cells/µL.',
  },
  prose:
    'With WBC 5 ×10³/µL and neutrophil 40%, the absolute neutrophil count is 2,000 cells/µL.',
} as const;
