/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Total area mulch volume',
  inputs: {
    mode: 'total' as const,
    totalArea: '200',
    totalAreaUnit: 'm2' as const,
    depth: '2',
    depthUnit: 'cm' as const,
  },
  outputs: {
    areaM2: 200,
    depthM: 0.02,
    volumeM3: 4,
    volumeYd3: 5.231802477257569,
    volumeL: 4000,
    primaryValue: '4 m³',
  },
  prose:
    'A 200 m² area with a 2 cm mulch depth needs 4 m³ of mulch (about 5.231802477257569 yd³ or 4000 L).',
} as const;
