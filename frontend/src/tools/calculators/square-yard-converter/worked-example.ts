/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 square yards to square meters',
  inputs: {
    value: 10,
    from: 'yd2' as const,
    to: 'm2' as const,
  },
  outputs: {
    converted: 8.3612736,
    display: '8.3612736',
  },
  prose:
    '10 square yards equal 8.3612736 square meters.',
} as const;
