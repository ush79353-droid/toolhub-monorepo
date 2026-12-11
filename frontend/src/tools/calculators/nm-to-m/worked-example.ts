/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 nanometers to meters',
  inputs: {
    source: 'nm' as const,
    nm: 100,
    m: null,
  },
  outputs: {
    nm: 100,
    m: 1e-7,
    explanation: '100 nm ÷ 1,000,000,000 = 1e-7 m',
    mDisplay: '1e-7',
  },
  prose:
    '100 nanometers equals 1e-7 meters (100 nm ÷ 1,000,000,000 = 1e-7 m).',
} as const;
