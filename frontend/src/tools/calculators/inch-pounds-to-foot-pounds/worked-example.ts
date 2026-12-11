/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 120 inch-pounds to foot-pounds',
  inputs: {
    source: 'inlbf' as const,
    inlbf: 120,
    ftlbf: null,
  },
  outputs: {
    inlbf: 120,
    ftlbf: 10,
  },
  prose:
    '120 inch-pounds equals 10 foot-pounds.',
} as const;
