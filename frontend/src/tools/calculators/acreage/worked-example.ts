/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '220 yd by 220 yd plot in acres',
  inputs: {
    mode: 'dimensions' as const,
    width: 220,
    length: 220,
    widthUnit: 'yd' as const,
    lengthUnit: 'yd' as const,
    areaUnit: 'ac' as const,
  },
  outputs: {
    areaDisplay: 10,
    areaUnit: 'ac' as const,
    areaSquareMeters: 40468.564224,
    widthDisplay: 220,
    lengthDisplay: 220,
  },
  prose:
    'A 220 yd by 220 yd rectangle is 10 acres (40,468.564224 m²).',
} as const;
