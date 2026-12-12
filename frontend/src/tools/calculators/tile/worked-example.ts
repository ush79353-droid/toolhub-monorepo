/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12×12 cm tiles on a 20×15 m floor, 2.5 mm gaps',
  inputs: {
    tileLength: 12,
    tileLengthUnit: 'cm' as const,
    tileWidth: 12,
    tileWidthUnit: 'cm' as const,
    areaMode: 'dimensions' as const,
    surfaceLength: 20,
    surfaceLengthUnit: 'm' as const,
    surfaceWidth: 15,
    surfaceWidthUnit: 'm' as const,
    gap: 0.25,
    gapUnit: 'cm' as const,
    wastagePercent: 0,
    tilesPerBox: null,
    price: null,
    priceMethod: 'per-tile' as const,
    currency: 'USD' as const,
    layoutPattern: 'straight' as const,
    includeLayout: false,
  },
  outputs: {
    surfaceAreaM2: 300,
    effectiveLengthMm: 122.5,
    effectiveWidthMm: 122.5,
    effectiveAreaM2: 0.01500625,
    baseTiles: 19992,
    finalTiles: 19992,
    summaryText: '19,992 tiles',
  },
  prose:
    'A 20×15 m floor (300 m²) with 12×12 cm tiles and 0.25 cm gaps needs 19,992 tiles at 0% wastage (effective size 122.5×122.5 mm).',
} as const;
