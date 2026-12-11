/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 atm across default pressure units',
  inputs: {
    pascals: 101325,
    units: ['atm', 'bar', 'Pa', 'psi'] as const,
    sourceField: 0,
  },
  outputs: {
    atm: 1,
    bar: 1.01325,
    Pa: 101325,
    psi: 14.69594877551345,
    psiDisplay: '14.695948775513',
  },
  prose:
    '1 atm equals 1.01325 bar, 101325 Pa, and 14.695948775513 psi.',
} as const;
