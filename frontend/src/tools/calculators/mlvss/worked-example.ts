/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Laboratory MLVSS from filter and crucible masses',
  inputs: {
    mlssSampleDm3: 1,
    mlssFilterG: 1,
    mlssFilterResidueG: 3,
    fsSampleDm3: 1,
    fsCrucibleG: 2,
    fsCrucibleAshG: 2.5,
  },
  outputs: {
    method: 'laboratory',
    mlssGL: 2,
    fixedSolidsGL: 0.5,
    mlvssMgL: 1500,
    interpretation: 'MLSS 2 g/L; fixed solids 0.5 g/L; MLVSS 1500 mg/L.',
  },
  prose:
    'With a 1 dm³ sample, filter mass 1→3 g and crucible 2→2.5 g, MLVSS is 1500 mg/L (MLSS 2 g/L, fixed solids 0.5 g/L).',
} as const;
