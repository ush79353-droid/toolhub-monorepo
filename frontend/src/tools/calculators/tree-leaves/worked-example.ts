/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Typical deciduous tree with equal plate and canopy',
  inputs: {
    speciesId: 'typical',
    plateDiameterCm: '100',
    plateLeaves: '10',
    canopyDiameterM: '1',
  },
  outputs: {
    lai: 4.7,
    leavesOnTree: 47,
    interpretation: '≈ 47 leaves on the tree (LAI 4.7).',
  },
  prose:
    'A typical deciduous tree (LAI 4.7) with 10 leaves on a 100 cm plate and a 1 m crown projection has about 47 leaves on the tree.',
} as const;
