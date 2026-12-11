/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mass from density and volume',
  inputs: {
    density: 8900,
    densityUnit: 'kg_m3' as const,
    volume: 1,
    volumeUnit: 'm3' as const,
    massUnit: 'kg' as const,
  },
  outputs: {
    densityKgPerM3: 8900,
    volumeM3: 1,
    massKg: 8900,
    massDisplay: 8900,
    summaryText: 'Mass: 8900 kg',
  },
  prose:
    'A density of 8900 kg/m³ and volume of 1 m³ give a mass of 8900 kg.',
} as const;
