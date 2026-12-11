/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 N·m to foot-pounds',
  inputs: {
    source: 'nm' as const,
    nm: 10,
    ftlbf: null,
  },
  outputs: {
    nm: 10,
    ftlbf: 7.3756214927726536,
    ftlbfDisplay: '7.375621492773',
  },
  prose:
    '10 newton-meters converts to about 7.375621492773 foot-pounds.',
} as const;
