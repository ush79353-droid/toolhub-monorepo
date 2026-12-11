/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female AjBW at 65 in and 80 kg',
  inputs: {
    sex: 'female' as const,
    heightText: '65',
    heightUnit: 'in' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
    resultWeightUnit: 'kg' as const,
  },
  outputs: {
    heightInches: 65,
    actualWeightKg: 80,
    ibwKg: 57.5,
    adjBwKg: 66.5,
    formattedIbw: '57.5 kg',
    formattedAdjBw: '66.5 kg',
    adjustmentApplied: true,
  },
  prose:
    'For a female 65 in tall weighing 80 kg, Robinson IBW is 57.5 kg and adjusted body weight is 66.5 kg.',
} as const;
