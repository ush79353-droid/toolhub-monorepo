/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hematocrit 42% over hemoglobin 14 g/dL',
  inputs: {
    hematocritPercentText: '42',
    hemoglobinGdlText: '14',
  },
  outputs: {
    ratio: 3,
    isApproximateRuleOfThree: false,
    formattedRatio: '3',
    statusHeadline: 'Hct/Hgb ratio',
  },
  prose:
    'With hematocrit 42% and hemoglobin 14 g/dL, the Hct/Hgb ratio is 3.',
} as const;
