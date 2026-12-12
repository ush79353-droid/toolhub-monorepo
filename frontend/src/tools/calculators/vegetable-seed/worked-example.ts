/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 cm rows at 25.4 cm seed spacing',
  inputs: {
    rowLengthCm: '100',
    rowCount: '2',
    seedDistanceCm: '25.4',
    seedlingRowLengthCm: '100',
    seedlingRowCount: '1',
    seedlingDistanceCm: '30.48',
  },
  outputs: {
    seedCount: 6,
    seedlingCount: 3,
  },
  prose:
    'With 100 cm rows, 25.4 cm seed spacing on 2 rows, and 30.48 cm seedling spacing on 1 row, you need about 6 seeds and 3 seedlings.',
} as const;