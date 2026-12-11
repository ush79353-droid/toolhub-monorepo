/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sleeve %EWL estimate at 170 cm and 120 kg',
  inputs: {
    heightText: '170',
    heightUnit: 'cm' as const,
    weightText: '120',
    weightUnit: 'kg' as const,
    surgeryType: 'gastric_sleeve' as const,
  },
  outputs: {
    excessWeightKg: 47.75,
    percentEwlApplied: 51.49,
    estimatedLossKg: 24.586475,
    predictedWeightKg: 95.41352499999999,
    percentTwlImplied: 20.488729166666666,
    formattedBmi: '41.5',
    metricLabel: '%EWL',
  },
  prose:
    'At 170 cm and 120 kg (excess weight 47.75 kg), applying 51.49% EWL estimates about 24.586475 kg lost to a predicted weight of 95.41352499999999 kg.',
} as const;
