/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One atmosphere into bar, psi, and pascals',
  inputs: {
    source: 'atm' as const,
    atm: 1,
    bar: null,
    psi: null,
    Pa: null,
  },
  outputs: {
    source: 'atm' as const,
    atm: 1,
    bar: 1.01325,
    psi: 14.69594877551422,
    Pa: 101325,
    isGaugeRelative: false,
    explanation:
      '1 atm → 1 atm · 1.01325 bar · 14.695948775514 psi · 101,325 Pa',
  },
  prose:
    '1 atm converts to 1.01325 bar, 14.69594877551422 psi, and 101325 Pa.',
} as const;
