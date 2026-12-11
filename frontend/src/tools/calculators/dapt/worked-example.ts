/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DAPT score for age ≥75 alone',
  inputs: {
    ageBand: 'age75plus' as const,
    diabetes: false,
    priorMiOrPci: false,
    miAtPresentation: false,
    stentDiameterLt3mm: false,
    veinGraftStent: false,
    chfOrLowEf: false,
    smoker: false,
    paclitaxelElutingStent: false,
  },
  outputs: {
    totalScore: -2,
    formattedScore: '-2',
    highScoreBand: false,
    agePoints: -2,
  },
  prose:
    'A patient aged ≥75 with no other DAPT score factors has a total DAPT score of −2 (not in the ≥2 high-score band).',
} as const;
