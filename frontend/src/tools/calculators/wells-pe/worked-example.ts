/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Clinical DVT signs only',
  inputs: {
    clinicalDvtSigns: true,
    heartRateOver100: false,
    immobilizationOrSurgery: false,
    priorDvtOrPe: false,
    hemoptysis: false,
    malignancy: false,
    peAsLikelyOrMore: false,
  },
  outputs: {
    score: 3,
    formattedScore: '3',
    twoLevel: 'unlikely' as const,
    threeLevel: 'intermediate' as const,
  },
  prose:
    'With clinical DVT signs as the only positive Wells PE criterion, the score is 3 (pulmonary embolism unlikely on the two-level model, intermediate on the three-level model).',
} as const;