/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wet food to dry-matter protein',
  inputs: {
    proteinPct: 10,
    fatPct: 5,
    fiberPct: 1,
    moisturePct: 75,
  },
  outputs: {
    proteinDmPct: 40,
    fatDmPct: 20,
    fiberDmPct: 4,
    othersDmPct: 36,
    othersAsFedPct: 9,
    dryMatterPct: 25,
    finalTotalDmPct: 100,
  },
  prose:
    'A product with 10% protein, 5% fat, 1% fiber, and 75% moisture is 25% dry matter; on a dry-matter basis protein is 40%, fat 20%, fiber 4%, and others 36%.',
} as const;
