/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default S.T.O.N.E. nephrolithometry score',
  inputs: {
    stoneSize: 's0_399' as const,
    tractLength: 'le100' as const,
    obstruction: 'none_mild' as const,
    calyces: 'c1_2' as const,
    density: 'le950' as const,
  },
  outputs: {
    totalScore: 5,
    stoneFreePercent: 94,
    explanation:
      'There is approximately a 94% chance of a stone-free outcome after the first percutaneous nephrolithotomy.',
  },
  prose:
    'With stone size 0–399 mm², tract ≤100 mm, none/mild obstruction, 1–2 calyces, and density ≤950 HU, the S.T.O.N.E. score is 5 (~94% stone-free chance after first PCNL).',
} as const;
