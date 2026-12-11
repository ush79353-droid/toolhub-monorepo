/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two D8 faces 3 and 5',
  inputs: {
    sides: 8,
    faces: [3, 5],
    rolledAt: 0,
  },
  outputs: {
    sides: 8,
    count: 2,
    faces: [3, 5],
    total: 8,
    average: 4,
    minPossible: 2,
    maxPossible: 16,
    rolledAt: 0,
  },
  prose:
    'Two eight-sided dice showing 3 and 5 total 8 (average 4), within a possible range of 2–16.',
} as const;
