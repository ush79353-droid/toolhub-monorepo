/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal BMI singleton at term',
  inputs: {
    height: '165',
    heightUnit: 'cm' as const,
    weight: '60',
    weightUnit: 'kg' as const,
    week: '40',
    twins: false,
  },
  outputs: {
    bmi: 22.03856749311295,
    formattedBmi: '22.04',
    bmiCategoryLabel: 'Normal weight (18.5–24.9)',
    minGainKg: 11.5,
    maxGainKg: 16,
    minWeightKg: 71.5,
    maxWeightKg: 76,
    formattedMinGain: '11.5 kg',
    formattedMaxGain: '16.0 kg',
    formattedMinWeight: '71.5 kg',
    formattedMaxWeight: '76.0 kg',
  },
  prose:
    'At 165 cm and 60 kg (BMI 22.04, normal), a singleton pregnancy at week 40 has a recommended gain of 11.5–16.0 kg, for a target weight of 71.5–76.0 kg.',
} as const;
