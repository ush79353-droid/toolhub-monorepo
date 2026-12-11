/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 14 angstroms to nanometers',
  inputs: {
    source: 'angstroms' as const,
    angstroms: 14,
    nanometers: null,
    mils: null,
  },
  outputs: {
    angstroms: 14,
    nanometers: 1.4,
    mils: 0.00005511811023622047,
    explanation: '14 Å ÷ 10 = 1.4 nm',
  },
  prose:
    '14 angstroms convert to 1.4 nanometers (14 Å ÷ 10 = 1.4 nm).',
} as const;
