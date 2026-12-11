/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ads conversion rate',
  inputs: {
    mode: 'ads' as const,
    totalConversions: 50,
    totalClicksOrVisits: 1000,
  },
  outputs: {
    conversionRatePercent: 5,
    rateDisplay: '5',
  },
  prose:
    'With 50 conversions from 1,000 clicks (ads mode), the conversion rate is 5%.',
} as const;
