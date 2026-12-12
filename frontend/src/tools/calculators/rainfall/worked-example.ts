/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 mm rain over 1 m²',
  inputs: {
    lengthM: 1,
    widthM: 1,
    areaM2: 1,
    depthM: 0.001,
    areaUnit: 'm2' as const,
    depthUnit: 'mm' as const,
    volumeUnit: 'L' as const,
    areaSource: 'dimensions' as const,
  },
  outputs: {
    volumeM3: 0.001,
    areaFormatted: '1 m²',
    depthFormatted: '1 mm',
    volumeFormatted: '1 L',
  },
  prose:
    'One millimetre of rain over a 1 m² catchment yields 0.001 m³ (1 L) of theoretical rainfall volume.',
} as const;
