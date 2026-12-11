/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AND gate with inputs 1 and 1',
  inputs: {
    gate: 'AND' as const,
    a: 1 as const,
    b: 1 as const,
  },
  outputs: {
    gate: 'AND',
    a: 1,
    b: 1,
    y: 1,
    expression: 'Y = A · B',
    inputCount: 2,
    summaryText:
      'Logic Gate Calculator\nGate: AND\nA = 1\nB = 1\nY = A · B\nY = 1',
  },
  prose:
    'For an AND gate with A = 1 and B = 1, the Boolean expression Y = A · B gives output Y = 1.',
} as const;
