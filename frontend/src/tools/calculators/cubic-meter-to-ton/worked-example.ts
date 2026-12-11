/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 m³ of fresh water to metric tonnes',
  inputs: {
    source: 'volume' as const,
    category: 'liquids' as const,
    materialId: 'fresh-water-4c',
    densityValue: 1000,
    densityUnit: 'kgPerM3' as const,
    volumeM3: 1,
    massTons: null,
    tonUnit: 'metricTonne' as const,
  },
  outputs: {
    densityKgPerM3: 1000,
    volumeM3: 1,
    massTons: 1,
    massKg: 1000,
    explanation: '1 m³ × 1000 kg/m³ ÷ 1000 = 1 metric t',
  },
  prose:
    'At 1000 kg/m³, 1 m³ of fresh water (4 °C) has a mass of 1 metric tonne (1000 kg).',
} as const;
