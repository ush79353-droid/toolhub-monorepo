/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female Watson TBW at 30 y, 170 cm, 65 kg',
  inputs: {
    sex: 'female' as const,
    ageText: '30',
    heightText: '170',
    weightText: '65',
    heightUnit: 'cm' as const,
    weightUnit: 'kg' as const,
    volumeUnit: 'L' as const,
  },
  outputs: {
    tbwLiters: 32.105,
    tbwKg: 32.105,
    percentBodyWeight: 49.39230769230768,
    formattedVolume: '32.10',
    formattedMass: '32.10',
    formattedPercent: '49.4',
  },
  prose:
    'For a 30-year-old female at 170 cm and 65 kg, the Watson equation estimates total body water at 32.105 L (≈32.10 kg), about 49.4% of body weight.',
} as const;
