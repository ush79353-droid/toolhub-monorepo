/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One US liquid gallon of water to pounds',
  inputs: {
    source: 'volume' as const,
    liquidId: 'water',
    gallonStandard: 'usLiquid' as const,
    densityValue: 1,
    densityUnit: 'kgPerL' as const,
    volume: 1,
    volumeUnit: 'usLiquidGal' as const,
    mass: null,
    massUnit: 'lb' as const,
  },
  outputs: {
    densityGPerMl: 1,
    volumeMl: 3785.411784,
    massG: 3785.411784,
    volume: 1,
    mass: 8.34540445201933,
  },
  prose:
    '1 US liquid gallon of water at 1 kg/L density equals 8.34540445201933 pounds.',
} as const;
