/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Na 140 with glucose 500 mg/dL',
  inputs: {
    sodiumText: '140',
    glucoseText: '500',
    glucoseUnit: 'mg_dl' as const,
    showOlderVersion: true,
  },
  outputs: {
    sodiumMeqL: 140,
    glucoseMgDl: 500,
    correctedHillier: 149.6,
    correctedKatz: 146.4,
    formattedHillier: '149.6',
    formattedKatz: '146.4',
  },
  prose:
    'With measured sodium 140 mEq/L and glucose 500 mg/dL, corrected sodium is 149.6 mEq/L by Hillier (2.4) and 146.4 mEq/L by the older Katz factor.',
} as const;
