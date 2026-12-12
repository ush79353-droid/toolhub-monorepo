/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US annual pay gap 60k vs 51k',
  inputs: {
    countryId: 'US',
    frequency: 'annually' as const,
    menEarnings: 60000,
    womenEarnings: 51000,
  },
  outputs: {
    payGapPercent: 15,
    absoluteDifference: 9000,
    interpretation:
      "Women’s average earnings are 15.00% lower than men’s for the amounts entered.",
  },
  prose:
    "With men’s average earnings of 60000 and women’s of 51000, the unadjusted gender pay gap is 15% (a 9000 difference).",
} as const;
