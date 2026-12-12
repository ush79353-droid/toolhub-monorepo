/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Douglas fir 2×10 select structural, L/240',
  inputs: {
    species: 'douglas_fir_larch' as const,
    grade: 'select_structural' as const,
    size: '2x10' as const,
    spanM: 2.4384,
    loadNpm: 3502.536,
    deflectionDivisor: 240,
  },
  outputs: {
    deflectionCm: 0.275901,
    deflectionMaxCm: 1.016,
    deflectionOk: true,
    FbPrimeMpa: 10.342136,
    fbMpa: 7.040673,
    fvMpa: 0.464489,
    bendingOk: true,
    shearOk: true,
    interpretation: 'deflection OK · bending OK · shear OK',
  },
  prose:
    'Douglas fir–larch 2×10 select structural over 2.4384 m at 3502.536 N/m passes deflection (0.276 cm vs 1.016 cm limit), bending, and shear.',
} as const;