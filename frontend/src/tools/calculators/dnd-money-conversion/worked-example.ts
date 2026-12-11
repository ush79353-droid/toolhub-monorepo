/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 gold pieces to silver',
  inputs: {
    amount: 10,
    from: 'gp' as const,
    to: 'sp' as const,
  },
  outputs: {
    result: 100,
  },
  prose: '10 gp exchanges to 100 sp.',
} as const;
