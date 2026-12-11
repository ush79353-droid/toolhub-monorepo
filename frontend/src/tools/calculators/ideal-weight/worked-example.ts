/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female IBW at 167 cm',
  inputs: {
    sex: 'female' as const,
    heightText: '167',
    heightUnit: 'cm' as const,
    weightText: '',
    weightUnit: 'kg' as const,
  },
  outputs: {
    heightCm: 167,
    heightInches: 65.74803149606299,
    inchesOverFiveFeet: 5.748031496062993,
    belowFiveFeet: false,
    estimates: [
      {
        id: 'devine' as const,
        kg: 58.72047244094488,
        formattedKg: '58.7',
        formattedDisplay: '58.7 kg',
      },
      {
        id: 'robinson' as const,
        kg: 58.77165354330709,
        formattedKg: '58.8',
        formattedDisplay: '58.8 kg',
      },
      {
        id: 'miller' as const,
        kg: 60.917322834645674,
        formattedKg: '60.9',
        formattedDisplay: '60.9 kg',
      },
      {
        id: 'hamwi' as const,
        kg: 58.145669291338585,
        formattedKg: '58.1',
        formattedDisplay: '58.1 kg',
      },
    ],
  },
  prose:
    'For a female at 167 cm, Devine IBW is 58.7 kg, Robinson 58.8 kg, Miller 60.9 kg, and Hamwi 58.1 kg.',
} as const;
