/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert one bar across pressure units',
  inputs: {
    value: 1,
    from: 'bar' as const,
  },
  outputs: {
    pascals: 100_000,
    bar: 1,
    Pa: 100_000,
    kPa: 100,
    psi: 14.503773773020923,
    atm: 0.9869232667160128,
    formattedPsi: '14.503773773021',
    formattedAtm: '0.98692326671601',
  },
  prose:
    '1 bar converts to 100,000 Pa, 100 kPa, about 14.503773773021 psi, and 0.98692326671601 atm.',
} as const;
