/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Anion gap from Na 140, Cl 104, HCO₃ 24',
  inputs: {
    sodiumText: '140',
    chlorideText: '104',
    bicarbonateText: '24',
    potassiumText: '0',
    albuminText: '4',
  },
  outputs: {
    anionGap: 12,
    anionGapWithK: 12,
    correctedAnionGap: 12,
    formattedAnionGap: '12.0',
    formattedCorrected: '12.0',
  },
  prose:
    'With Na 140, Cl 104, HCO₃ 24, K 0, and albumin 4 g/dL, the anion gap is 12.0 and the albumin-corrected AG is also 12.0.',
} as const;
