/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Density from mass and volume',
  inputs: {
    mass: 8900,
    massUnit: 'kg' as const,
    volume: 1,
    volumeUnit: 'm3' as const,
    resultDensityUnit: 'kg_m3' as const,
  },
  outputs: {
    mode: 'density' as const,
    massKg: 8900,
    volumeM3: 1,
    densityKgPerM3: 8900,
    displayValue: 8900,
    displayUnit: 'kg/m³',
    primaryLabel: 'Calculated Density',
    formulaUsed: 'ρ = m / V',
    summaryText: 'Density: 8900 kg/m³',
  },
  prose: 'A mass of 8900 kg in a volume of 1 m³ has a density of 8900 kg/m³.',
} as const;
