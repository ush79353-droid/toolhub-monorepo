/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 square meters to square feet',
  inputs: {
    value: 10,
    from: 'm2' as const,
    to: 'ft2' as const,
  },
  outputs: {
    converted: 107.63910416709722,
    display: '107.6391041671',
  },
  prose:
    '10 square meters convert to 107.6391041671 square feet.',
} as const;
