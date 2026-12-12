/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Measured Na 130 with TG 5000 mg/dL',
  inputs: {
    measuredSodiumText: '130',
    triglyceridesText: '5000',
    triglycerideUnit: 'mg/dL' as const,
  },
  outputs: {
    measuredSodium: 130,
    triglyceridesMgPerDl: 5000,
    sodiumChange: 10,
    correctedSodium: 140,
    formattedChange: '10',
    formattedCorrected: '140',
  },
  prose:
    'With measured sodium 130 mEq/L and triglycerides 5000 mg/dL, ΔNa is 10 mEq/L and corrected sodium is 140 mEq/L.',
} as const;
