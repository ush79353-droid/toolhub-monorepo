/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal BMI singleton at term (165 cm, 60 kg)',
  inputs: {
    height: '165',
    heightUnit: 'cm' as const,
    weight: '60',
    weightUnit: 'kg' as const,
    week: '40',
    twins: false,
    resultWeightUnit: 'kg' as const,
    resultGainUnit: 'kg' as const,
  },
  outputs: {
    bmi: 22.03856749311295,
    formattedBmi: '22.04',
    bmiCategory: 'normal',
    minGainKg: 11.5,
    maxGainKg: 16,
    minWeightKg: 71.5,
    maxWeightKg: 76,
    formattedMinGain: '11.5',
    formattedMaxGain: '16.0',
    formattedMinWeight: '71.5',
    formattedMaxWeight: '76.0',
  },
  prose:
    'At 165 cm and 60 kg pre-pregnancy (BMI 22.04, normal), the IOM singleton gain range by week 40 is 11.5–16.0 kg, for a recommended weight of about 71.5–76.0 kg.',
} as const;
