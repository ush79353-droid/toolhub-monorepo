/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 MPa to other pressure units',
  inputs: {
    value: 1,
    from: 'MPa' as const,
    to: 'bar' as const,
  },
  outputs: {
    bar: 10,
    psi: 145.03773773020922,
    atm: 9.869232667160128,
    Torr: 7500.616827041697,
    barDisplay: '10',
    psiDisplay: '145.037737730209',
  },
  prose:
    '1 MPa equals 10 bar, about 145.037737730209 psi, 9.869232667160128 atm, and 7500.616827041697 Torr.',
} as const;
