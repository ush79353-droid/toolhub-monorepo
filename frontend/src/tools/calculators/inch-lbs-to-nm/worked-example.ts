/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 100 inch-pounds to newton-meters',
  inputs: {
    source: 'inlbf' as const,
    inlbf: 100,
    nm: null,
  },
  outputs: {
    inlbf: 100,
    nm: 11.29848290276167,
  },
  prose:
    '100 inch-pounds equals 11.29848290276167 newton-meters.',
} as const;
