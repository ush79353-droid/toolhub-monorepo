/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×5 m bed at 20 cm depth',
  inputs: {
    lengthM: '10',
    widthM: '5',
    depthCm: '20',
    densityKgPerM3: '1200',
    priceMode: 'volume' as const,
    pricePerTonnePkr: '',
    pricePerM3Pkr: '',
  },
  outputs: {
    areaM2: 50,
    volumeM3: 10,
    weightTonnes: 12,
    totalCostPkr: null,
  },
  prose:
    'A 10×5 m area at 20 cm depth needs 10 m³ of soil, which weighs 12 t at 1200 kg/m³.',
} as const;
