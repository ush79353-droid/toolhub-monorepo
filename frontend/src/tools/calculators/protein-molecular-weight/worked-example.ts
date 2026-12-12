/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single alanine residue molecular weight',
  inputs: {
    residues: ['A'] as const,
  },
  outputs: {
    massDa: 89.09,
    massKDa: 0.089,
    sequenceSymbols: 'Ala',
    residueCount: 1,
  },
  prose:
    'A single alanine residue has average isotopic mass 89.09 u (0.089 kDa).',
} as const;
