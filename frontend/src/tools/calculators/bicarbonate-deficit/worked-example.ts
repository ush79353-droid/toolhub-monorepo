/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '72 kg patient, HCO₃ 19 toward 24',
  inputs: {
    weightText: '72',
    weightUnit: 'kg' as const,
    actualBicarbText: '19',
    desiredBicarbText: '24',
  },
  outputs: {
    deficitMmol: 180,
    concentrationGapMmolL: 5,
    formattedDeficit: '180',
  },
  prose:
    'For a 72 kg patient with actual HCO₃ 19 mmol/L and desired 24 mmol/L, the estimated bicarbonate deficit is 180 mmol.',
} as const;
