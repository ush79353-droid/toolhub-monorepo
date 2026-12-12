/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3×2 m square garden at 50 cm spacing',
  inputs: {
    plantingType: 'garden' as const,
    gardenGrid: 'square' as const,
    lengthM: '3',
    widthM: '2',
    borderCm: '0',
    plantSpacingCm: '50',
    rowSpacingCm: '50',
    densityPerM2: '',
    hedgeQuestion: 'howMany' as const,
    hedgeRows: '1' as const,
    hedgeLengthM: '',
    hedgeSpacingCm: '33',
    hedgePlantsPerRow: '',
    costPerPlant: '',
  },
  outputs: {
    areaM2: 6,
    densityPerM2: 4,
    rows: 5,
    plantsPerRow: 7,
    evenRowPlants: null,
    totalPlants: 35,
    triangleRowSpacingM: null,
    plantingCost: null,
  },
  prose:
    'A 3 m × 2 m square garden with 0 border and 50 cm plant spacing fits 35 plants (5 rows × 7 per row) on 6 m² at density 4 per m².',
} as const;
