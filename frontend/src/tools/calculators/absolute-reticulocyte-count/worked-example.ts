/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ARC from hematocrit and 1% reticulocytes',
  inputs: {
    hematocritPercentText: '45',
    referenceHematocritPercentText: '45',
    reticulocytePercentText: '1',
  },
  outputs: {
    absoluteCountCellsPerMicroliter: 50000,
    correctedReticulocytePercent: 1,
  },
  prose:
    'At hematocrit 45% (reference 45%) with reticulocyte 1%, the absolute reticulocyte count is 50,000 cells/µL and the corrected reticulocyte percent is 1%.',
} as const;
