/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One Nepal katha to square feet and meters',
  inputs: {
    source: 'katha' as const,
    regionId: 'nepal' as const,
    katha: 1,
    ft2: null,
    m2: null,
  },
  outputs: {
    regionName: 'Nepal',
    squareFeetPerKatha: 3645,
    squareMetersPerKatha: 338.6315808,
    katha: 1,
    ft2: 3645,
    m2: 338.6315808,
    explanation: '1 katha × 3,645 = 3,645 ft² (338.6315808 m²)',
  },
  prose:
    'In Nepal, 1 katha equals 3,645 ft² (338.6315808 m²).',
} as const;
