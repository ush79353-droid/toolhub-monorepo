/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One psi in common pressure units',
  inputs: {
    value: 1,
    from: 'psi' as const,
  },
  outputs: {
    pascals: 6894.757293168361,
    bar: 0.0689475729316836,
    atm: 0.06804596390987773,
    kPa: 6.894757293168361,
    formattedBar: '0.06894757293168',
    formattedAtm: '0.06804596390988',
    formattedKPa: '6.894757293168',
  },
  prose:
    '1 psi equals 6894.757293168361 Pa, about 0.06894757293168 bar, 0.06804596390988 atm, and 6.894757293168 kPa.',
} as const;
