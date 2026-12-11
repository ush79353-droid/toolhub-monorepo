/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Molecular weight of water (H2O)',
  inputs: {
    formula: 'H2O',
  },
  outputs: {
    molecularWeight: 18.015,
    molarMass: 18.015,
    molecularMassU: 18.015,
    totalAtoms: 3,
    uniqueElements: 2,
    summaryText: 'H2O = 18.015 g/mol',
    formulaText:
      'Formula: H2O\nMW = Σ(nᵢ × Aᵢ) = (2 × 1.008) + (1 × 15.999)\nMW = 18.015 g/mol',
  },
  prose:
    'For water (H2O), the molecular weight is 18.015 g/mol from 2 × 1.008 (H) + 1 × 15.999 (O).',
} as const;
