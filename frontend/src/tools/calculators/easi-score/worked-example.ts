/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum EASI score for age 8 and over',
  inputs: {
    ageGroup: 'over8' as const,
    regions: {
      headNeck: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
      trunk: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
      upperLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
      lowerLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    },
  },
  outputs: {
    total: 72,
    formattedTotal: '72',
    regionContributions: {
      headNeck: 7.2,
      trunk: 21.599999999999998,
      upperLimbs: 14.4,
      lowerLimbs: 28.8,
    },
  },
  prose:
    'With maximum area and severity scores on all regions for age 8 and over, the EASI total is 72.',
} as const;
