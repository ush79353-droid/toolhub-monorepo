/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '101,325 Pa to standard atmosphere',
  inputs: {
    value: 101325,
    from: 'Pa' as const,
    to: 'atm' as const,
  },
  outputs: {
    atm: 1,
    bar: 1.01325,
    Torr: 760,
    kPa: 101.325,
    psi: 14.69594877551345,
  },
  prose:
    '101,325 pascals equals 1 atm (also 1.01325 bar, 760 Torr, and about 14.69595 psi).',
} as const;
