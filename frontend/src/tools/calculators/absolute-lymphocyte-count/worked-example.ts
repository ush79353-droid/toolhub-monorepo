/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ALC from WBC and lymphocyte %',
  inputs: {
    wbcText: '6',
    lymphocytePercentText: '25',
  },
  outputs: {
    absoluteCount: 1.5,
    absoluteCountPerLiter: 1.5,
    absoluteCountCellsPerMicroliter: 1500,
    statusDetail:
      'ALC = 6 × (25 ÷ 100) = 1.5 ×10³/µL (1.5 ×10⁹/L) = 1,500 cells/µL.',
  },
  prose:
    'With a WBC of 6 ×10³/µL and lymphocytes at 25%, the absolute lymphocyte count is 1.5 ×10³/µL (1,500 cells/µL).',
} as const;
