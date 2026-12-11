/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '36 in vanity rectangular mirror',
  inputs: {
    vanityWidth: 36,
    sideMargin: 2,
    vanityHeight: 34,
    vanityGap: 6,
    ceilingHeight: 96,
    ceilingClearance: 8,
    preferredAspectRatio: 1.2,
  },
  outputs: {
    recommendedWidth: 32,
    bottomHeight: 40,
    availableHeight: 48,
    recommendedHeight: 38.4,
  },
  prose:
    'For a 36 in vanity with 2 in side margins, 34 in vanity height, 6 in gap, and 96 in ceiling with 8 in clearance, a rectangular mirror guideline is 32 in wide by 38.4 in tall.',
} as const;
