/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FFMI at 80 kg, 25% body fat, 200 cm',
  inputs: {
    sex: 'female' as const,
    heightText: '200',
    heightUnit: 'cm' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
    bodyFatText: '25',
    ffmUnit: 'kg' as const,
    fatMassUnit: 'kg' as const,
  },
  outputs: {
    ffmi: 15,
    normalizedFfmi: 13.780000000000001,
    fatFreeMassKg: 60,
    fatMassKg: 20,
    formattedFfmi: '15',
    formattedNormalizedFfmi: '13.78',
    formattedFfm: '60',
    formattedFatMass: '20',
  },
  prose:
    'At 80 kg with 25% body fat and height 200 cm, fat-free mass is 60 kg, FFMI is 15, and normalized FFMI is 13.78.',
} as const;
