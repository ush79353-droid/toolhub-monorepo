/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default 3×3 matrix to RREF',
  inputs: {
    rows: 3,
    cols: 3,
    cells: [
      ['1', '2', '3'],
      ['2', '4', '6'],
      ['1', '1', '1'],
    ],
    augmented: false,
  },
  outputs: {
    rows: 3,
    cols: 3,
    augmented: false,
    original: [
      ['1', '2', '3'],
      ['2', '4', '6'],
      ['1', '1', '1'],
    ],
    rref: [
      ['1', '0', '-1'],
      ['0', '1', '2'],
      ['0', '0', '0'],
    ],
    rank: 2,
    pivotColumns: [1, 2],
    freeColumns: [3],
    nullity: 1,
    augmentedAnalysis: {
      kind: 'not_augmented' as const,
      message:
        'Augmented mode is off; solution analysis applies only to linear systems.',
      freeVariables: [] as number[],
      uniqueSolution: null,
    },
  },
  prose:
    'The 3×3 matrix [[1,2,3],[2,4,6],[1,1,1]] reduces to RREF [[1,0,-1],[0,1,2],[0,0,0]] with rank 2, pivots in columns 1 and 2, and nullity 1.',
} as const;
