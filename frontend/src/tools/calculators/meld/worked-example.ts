/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MELD at floored labs and sodium 137',
  inputs: {
    bilirubinMgDl: 1,
    creatinineMgDl: 1,
    inr: 1,
    sodiumMmolL: 137,
  },
  outputs: {
    originalScore: 6,
    originalMortalityPct: 1.9,
    meldNaScore: 6,
    meldNaMortalityPct: 1.9,
  },
  prose:
    'With bilirubin 1 mg/dL, creatinine 1 mg/dL, INR 1, and sodium 137 mmol/L, the educational original MELD and MELD-Na scores are both 6 (historical 90-day mortality band 1.9%).',
} as const;
