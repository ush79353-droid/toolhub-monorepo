/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'IgG A280 = 1 · 1 cm path · DF 1',
  inputs: {
    proteinId: 'igg' as const,
    extinctionMolar: '210000',
    molecularWeightGPerMol: '150000',
    absorbance: '1',
    pathlengthCm: '1',
    dilutionFactor: '1',
  },
  outputs: {
    concentrationMgPerMl: 0.714286,
    molarConcentrationUM: 4.762,
  },
  prose:
    'For IgG with A=1, ε=210000 M⁻¹·cm⁻¹, MW=150000 g/mol, 1 cm path and dilution 1, concentration is 0.714286 mg/mL (4.762 μM).',
} as const;
