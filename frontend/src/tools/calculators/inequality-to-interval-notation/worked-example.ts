/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple strict upper bound to interval',
  inputs: {
    kind: 'simple' as const,
    simpleOp: 'lt' as const,
    bound: 5,
  },
  outputs: {
    inequalityDisplay: 'x < 5',
    intervalNotation: '(−∞,5)',
    primaryResult: '(−∞,5)',
    empty: false,
    allReals: false,
    endpointSummary: 'left −∞ (open); right 5 (open)',
  },
  prose:
    'The inequality x < 5 converts to interval notation (−∞,5), with an open right endpoint at 5.',
} as const;
