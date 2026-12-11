/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200 m² at 3 cm gravel depth',
  inputs: {
    mode: 'total' as const,
    totalArea: '200',
    totalAreaUnit: 'm2' as const,
    length: '20',
    lengthUnit: 'm' as const,
    width: '10',
    widthUnit: 'm' as const,
    diameter: '10',
    diameterUnit: 'm' as const,
    depth: '3',
    depthUnit: 'cm' as const,
    densityProfile: 'gravel_std' as const,
    customDensityKgM3: '1680',
    price: '',
    priceUnit: 'kg' as const,
  },
  outputs: {
    areaM2: 200,
    depthM: 0.03,
    densityKgM3: 1680,
    volumeM3: 6,
    volumeFt3: 211.8880003289315,
    volumeYd3: 7.847703715886353,
    volumeL: 6000,
    weightKg: 10080,
    weightTonne: 10.08,
    weightShortTon: 11.11129801411783,
    weightLb: 22222.596009599998,
    primaryValue: '6 m³',
  },
  prose:
    'A coverage area of 200 m² at 3 cm depth needs 6 m³ of gravel (about 10080 kg at 1680 kg/m³).',
} as const;
