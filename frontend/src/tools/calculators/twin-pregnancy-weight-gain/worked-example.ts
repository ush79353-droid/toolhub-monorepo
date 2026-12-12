/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Twin pregnancy at term for normal BMI',
  inputs: {
    height: '165',
    heightUnit: 'cm',
    weight: '60',
    weightUnit: 'kg',
    week: '40',
    twins: true,
  },
  outputs: {
    bmi: 22.03856749311295,
    formattedBmi: '22.04',
    minGainKg: 17,
    maxGainKg: 25,
    minWeightKg: 77,
    maxWeightKg: 85,
    formattedMinGain: '17.0',
    formattedMaxGain: '25.0',
  },
  prose:
    'At 165 cm and 60 kg (BMI 22.04) with twins at week 40, recommended total gain is 17.0–25.0 kg (delivery weight about 77–85 kg).',
} as const;