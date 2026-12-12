/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female 167 cm protective VT and ETT depth',
  inputs: {
    height: 167,
    heightUnit: 'cm' as const,
    sex: 'female' as const,
    depthUnit: 'cm' as const,
    volumeUnit: 'mL' as const,
  },
  outputs: {
    heightCm: 167,
    ibwKg: 58.72047244094488,
    vtMinMl: 352.3228346456693,
    vtMaxMl: 469.76377952755905,
    ettDepthCm: 20.7,
    formattedIbw: '58.72 kg',
    formattedVtMin: '352 mL',
    formattedVtMax: '470 mL',
    formattedEttDepth: '20.7 cm',
  },
  prose:
    'A 167 cm female has Devine IBW 58.72 kg, a 6–8 mL/kg tidal volume of about 352–470 mL, and Chula Ideal ETT depth 20.7 cm.',
} as const;
