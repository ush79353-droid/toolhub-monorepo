/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weight-only PV at 70 kg and 40% Hct',
  inputs: {
    weightText: '70',
    weightUnit: 'kg' as const,
    hematocritText: '40',
    volumeUnit: 'mL' as const,
  },
  outputs: {
    femaleWeightOnlyMl: 2730,
    maleWeightOnlyMl: 2940,
    formattedFemale: '2730',
    formattedMale: '2940',
  },
  prose:
    'At 70 kg and 40% hematocrit, weight-only plasma volume is 2730 mL (female) and 2940 mL (male).',
} as const;
