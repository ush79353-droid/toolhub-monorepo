/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bounce rate from one-page visits',
  inputs: {
    websiteVisits: 1000,
    onePageVisits: 350,
  },
  outputs: {
    bounceRatePercent: 35,
    formattedRate: '35',
  },
  prose:
    'With 1,000 website visits and 350 one-page visits, the bounce rate is 35%.',
} as const;
