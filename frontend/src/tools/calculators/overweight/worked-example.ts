/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult BMI for 80 kg at 1.75 m',
  inputs: {
    childMode: false,
    weightText: '80',
    weightUnit: 'kg' as const,
    heightText: '1.75',
    heightUnit: 'm' as const,
    sex: '' as const,
    ageText: '',
  },
  outputs: {
    heightMeters: 1.75,
    weightKg: 80,
    bmi: 26.122448979591837,
    ponderalIndex: 14.927113702623906,
    formattedBmi: '26.12',
    formattedPonderal: '14.93',
    categoryId: 'overweight',
    categoryLabel: 'Overweight',
  },
  prose:
    'At 80 kg and 1.75 m, BMI is 26.12 (WHO Overweight) and the adult ponderal index is 14.93 kg/m³.',
} as const;
