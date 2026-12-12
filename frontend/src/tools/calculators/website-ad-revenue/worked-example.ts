/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ad revenue from visits and page RPM',
  inputs: {
    visits: 10_000,
    pageViewsPerVisit: 2.5,
    pageRpm: 200,
    currency: 'PKR' as const,
  },
  outputs: {
    pageViews: 25_000,
    revenue: 5_000,
    pageViewsDisplay: '25,000',
    revenueDisplay: '5,000.00',
  },
  prose:
    '10,000 visits at 2.5 page views each yield 25,000 page views; at 200 PKR per thousand page views, estimated revenue is 5,000.00 PKR.',
} as const;