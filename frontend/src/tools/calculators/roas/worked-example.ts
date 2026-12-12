/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROAS from 10,000 spend and 40,000 revenue',
  inputs: {
    adSpend: 10000,
    adRevenue: 40000,
    currency: 'PKR' as const,
  },
  outputs: {
    roasPercent: 400,
    roasRatio: 4,
    adOnlyRoiPercent: 300,
    formattedRoasPercent: '400',
    formattedRoasRatio: '4×',
    formattedAdOnlyRoiPercent: '300',
  },
  prose:
    'With 10,000 PKR ad spend and 40,000 PKR ad revenue, ROAS is 400% (4×) and ad-only ROI is 300%.',
} as const;
