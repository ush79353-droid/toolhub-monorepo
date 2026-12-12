/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3,000 IU retinol for a woman aged 19–50',
  inputs: {
    sex: 'female' as const,
    ageBand: 'y19_50' as const,
    retinol: {
      iuText: '3000',
      raeText: '900',
      lastEdited: 'iu' as const,
    },
  },
  outputs: {
    rdaMcgRae: 700,
    rdaKind: 'rda' as const,
    totalRaeMcg: 900,
    vsRdaPercent: 128.57142857142858,
    statusHeadline: 'Total 900 mcg RAE from 4 source panels',
  },
  prose:
    '3,000 IU retinol supplies 900 mcg RAE, about 128.6% of the 700 mcg RAE/day RDA for women 19–50.',
} as const;