/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 square meter to square feet',
  inputs: {
    value: 1,
    from: 'm2' as const,
    to: 'ft2' as const,
  },
  outputs: {
    converted: 10.763910416709722,
    display: '10.7639104167',
  },
  prose:
    '1 square meter equals 10.7639104167 square feet.',
} as const;
