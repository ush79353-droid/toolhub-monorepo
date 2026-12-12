/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'No risk factors, heart rate under 75',
  inputs: {
    ageOver65: false,
    surgeryOrFractureLastMonth: false,
    activeMalignancy: false,
    priorDvtOrPe: 'no',
    heartRateBand: 'under75',
    unilateralLowerLimbPain: 'no',
    deepVenousPainAndUnilateralEdema: 'no',
    hemoptysis: 'no',
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    twoLevel: 'unlikely',
    threeLevel: 'low',
  },
  prose:
    'With no revised Geneva risk factors and heart rate under 75, the score is 0 (PE unlikely; low three-level probability).',
} as const;
