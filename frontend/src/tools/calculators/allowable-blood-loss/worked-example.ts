/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MABL for a 70 kg adult female',
  inputs: {
    ageSexCategory: 'adult_female' as const,
    weightKgText: '70',
    initialHemoglobinGPerDlText: '14',
    lowestAcceptableHemoglobinGPerDlText: '10',
  },
  outputs: {
    estimatedBloodVolumeMl: 4550,
    allowableBloodLossMl: 1516.6666666666667,
  },
  prose:
    'For a 70 kg adult female with initial Hb 14 g/dL and lowest acceptable Hb 10 g/dL, estimated blood volume is 4,550 mL and allowable blood loss is about 1,517 mL.',
} as const;
