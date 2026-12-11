/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25 °centigrade to Celsius',
  inputs: {
    source: 'centigrade' as const,
    centigrade: 25,
    celsius: null,
  },
  outputs: {
    source: 'centigrade',
    centigrade: 25,
    celsius: 25,
    explanation: '25 °centigrade = 25 °C (identical scale)',
  },
  prose:
    '25 °centigrade equals 25 °C because the scales are identical.',
} as const;
