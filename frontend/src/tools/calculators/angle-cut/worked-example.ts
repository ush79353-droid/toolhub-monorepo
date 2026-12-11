/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Knee brace A=40 cm, C=60 cm, t=10 cm',
  inputs: {
    thicknessCm: 10,
    dims: {
      A: 40,
      B: 44.721359549995796,
      ag: 13.416407864998739,
    },
    providedKeys: ['A', 'B', 'ag'] as const,
  },
  outputs: {
    A: 40,
    a: 26.583592,
    ag: 13.416408,
    B: 44.72136,
    b: 29.72136,
    bp: 15,
    alphaDeg: 48.1897,
    betaDeg: 41.8103,
    C: 60,
    c: 39.875388,
    CA: 8.944272,
    CB: 11.18034,
    interpretation: 'α ≈ 48.19° · β ≈ 41.81° · C ≈ 60 cm · c ≈ 39.875 cm.',
  },
  prose:
    'With outer leg A=40 cm, hypotenuse C=60 cm, and plank thickness 10 cm, the cut angles are α ≈ 48.19° and β ≈ 41.81°, with inner length c ≈ 39.875 cm.',
} as const;
