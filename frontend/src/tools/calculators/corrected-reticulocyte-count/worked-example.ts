/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Patient hematocrit equals reference hematocrit',
  inputs: {
    hematocritPercentText: '45',
    reticulocytePercentText: '2',
    useCustomReferenceHematocrit: false,
    referenceHematocritPercentText: '45',
    showMaturationIndex: false,
  },
  outputs: {
    correctedReticulocytePercent: 2,
    referenceHematocritUsed: 45,
    formattedCorrectedPercent: '2',
  },
  prose:
    'With reticulocytes 2% and patient hematocrit 45% equal to the 45% reference, the corrected reticulocyte count is 2%.',
} as const;
