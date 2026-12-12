/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4-band brown-black-red-gold color code',
  inputs: {
    bandCount: 4 as const,
    band1: 'brown' as const,
    band2: 'black' as const,
    multiplier: 'red' as const,
    tolerance: 'gold' as const,
  },
  outputs: {
    resistanceOhms: 1000,
    resistanceFormatted: '1 kΩ',
    tolerancePercent: 5,
    toleranceLabel: '±5%',
    minOhms: 950,
    maxOhms: 1050,
    minFormatted: '950 Ω',
    maxFormatted: '1.05 kΩ',
    bandSummary: 'Brown · Black · Red · Gold',
  },
  prose:
    'A 4-band brown-black-red-gold resistor reads 1 kΩ ±5% (950 Ω–1.05 kΩ).',
} as const;
