/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Floor of a positive decimal',
  inputs: {
    x: 3.7,
  },
  outputs: {
    floor: 3,
    ceiling: 4,
    formattedX: '3.7',
    formattedFloor: '3',
    primaryResult: '⌊3.7⌋ = 3',
  },
  prose:
    'For x = 3.7, the floor ⌊3.7⌋ is 3 (greatest integer ≤ 3.7) and the ceiling is 4.',
} as const;
