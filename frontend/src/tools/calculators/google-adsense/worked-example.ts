/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AdSense revenue from pageviews and CPC',
  inputs: {
    pageviews: 10000,
    adsPerPage: 2,
    ctrPercent: 2,
    cpc: 15,
    currency: 'PKR' as const,
  },
  outputs: {
    impressions: 20000,
    clicks: 400,
    revenue: 6000,
    impressionsDisplay: '20,000',
    clicksDisplay: '400',
    revenueDisplay: '6,000.00',
    currency: 'PKR' as const,
  },
  prose:
    'With 10000 pageviews, 2 ads per page, a 2% CTR, and a CPC of 15 PKR, AdSense yields 20000 impressions, 400 clicks, and 6000.00 PKR revenue.',
} as const;
