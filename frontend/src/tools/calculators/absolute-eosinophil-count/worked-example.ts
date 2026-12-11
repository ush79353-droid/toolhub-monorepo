/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AEC from WBC and eosinophil %',
  inputs: {
    wbcText: '8',
    eosinophilPercentText: '5',
  },
  outputs: {
    absoluteCount: 0.4,
    absoluteCountPerLiter: 0.4,
    statusDetail: 'AEC = 8 × (5 ÷ 100) = 0.4 ×10³/µL (0.4 ×10⁹/L).',
  },
  prose:
    'With a WBC of 8 ×10³/µL and eosinophils at 5%, the absolute eosinophil count is 0.4 ×10³/µL.',
} as const;
