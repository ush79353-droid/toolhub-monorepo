/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ADA/CUN-BAE female · age 30 · 180 cm · 60 kg',
  inputs: {
    sex: 'female' as const,
    method: 'ada' as const,
    age: '30',
    height: '180',
    heightUnit: 'cm' as const,
    weight: '60',
    weightUnit: 'kg' as const,
    neck: '',
    waist: '',
    hip: '',
    circumferenceUnit: 'cm' as const,
  },
  outputs: {
    bodyFatPercent: 23.301973936899863,
    fatMassKg: 13.981184362139919,
    leanMassKg: 46.01881563786008,
    formattedBodyFatPercent: '23.3',
  },
  prose:
    'For a 30-year-old female at 180 cm and 60 kg, the ADA/CUN-BAE estimate is 23.301973936899863% body fat (about 13.98 kg fat mass and 46.02 kg lean mass).',
} as const;
