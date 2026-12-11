/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 N·m to inch-pounds',
  inputs: {
    source: 'nm' as const,
    nm: 10,
    inlbf: null,
  },
  outputs: {
    nm: 10,
    inlbf: 88.50745791327185,
    inlbfDisplay: '88.507457913272',
  },
  prose:
    '10 newton-meters converts to about 88.507457913272 inch-pounds.',
} as const;
