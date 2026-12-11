/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ISTH defaults below overt DIC threshold',
  inputs: {
    platelets: 'gt100' as const,
    fibrinMarkers: 'no_increase' as const,
    ptProlongation: 'lt3' as const,
    fibrinogen: 'ge1' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    meetsOvertThreshold: false,
    statusHeadline: 'Below overt DIC threshold',
    interpretation:
      'Score 0 < 5: does not meet ISTH overt DIC threshold — DIC is not excluded.',
  },
  prose:
    'With platelets >100,000/µL, no fibrin-marker increase, PT prolongation <3 s, and fibrinogen ≥1 g/L, the ISTH overt DIC score is 0 (below the threshold of 5).',
} as const;
