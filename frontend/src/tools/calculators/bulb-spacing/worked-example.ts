/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1×1 m rectangular bed at 50 cm spacing',
  inputs: {
    grid: 'rectangular' as const,
    lengthM: 1,
    widthM: 1,
    borderM: 0,
    plantSpacingCm: 50,
    rowSpacingCm: 50,
  },
  outputs: {
    areaM2: 1,
    usableLengthM: 1,
    usableWidthM: 1,
    plantSpacingM: 0.5,
    rowSpacingM: 0.5,
    plantsPerRow: 3,
    rows: 3,
    plantCount: 9,
    interpretation: '9 plants on a rectangular grid (3 rows).',
  },
  prose:
    'A 1×1 m rectangular bed with no border and 50 cm plant and row spacing fits 9 plants in 3 rows of 3.',
} as const;
