/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Predictive T9 43556 → HELLO',
  inputs: {
    t9Input: '43556',
  },
  outputs: {
    output: 'HELLO',
    tokenKind: 'predictive' as const,
    tokenValue: 'HELLO',
  },
  prose:
    'The predictive T9 sequence 43556 decodes to HELLO.',
} as const;
