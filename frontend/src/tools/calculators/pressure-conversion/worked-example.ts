/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One bar in common pressure units',
  inputs: {
    value: 1,
    from: 'bar' as const,
    units: ['bar', 'psi', 'atm', 'Pa'] as const,
  },
  outputs: {
    pascals: 100_000,
    values: [1, 14.503773773020923, 0.9869232667160128, 100_000] as const,
    formatted: ['1', '14.503773773021', '0.98692326671601', '100000'] as const,
    kPa: 100,
  },
  prose:
    '1 bar equals 100,000 Pa, about 14.503773773021 psi, 0.98692326671601 atm, and 100 kPa.',
} as const;
