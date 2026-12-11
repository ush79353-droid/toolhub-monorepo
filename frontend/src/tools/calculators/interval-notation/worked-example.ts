/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-sided inequality to interval',
  inputs: {
    kind: 'one-sided' as const,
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
    'For x < 5, interval notation is (−∞,5).',
} as const;
