/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Solve for C in 2/3 = x/12',
  inputs: {
    mode: 'solveC' as const,
    unknown: 'C' as const,
    a: 2,
    b: 3,
    d: 12,
  },
  outputs: {
    solvedValue: 8,
    formattedSolved: '8',
    c: 8,
    crossAD: 24,
    crossBC: 24,
    proportionLabel: '2/3 = 8/12',
    primaryResult: 'C = 8',
    verified: true,
  },
  prose:
    'Solving 2/3 = x/12 by cross multiplication gives x = 8, verified because both cross products equal 24.',
} as const;
