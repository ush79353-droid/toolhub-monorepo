/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 10 kilometers to miles',
  inputs: {
    source: 'km' as const,
    km: 10,
    mi: null,
  },
  outputs: {
    source: 'km' as const,
    km: 10,
    mi: 6.2137119223733395,
    explanation: '10 km ÷ 1.609344 = 6.213711922373 mi',
  },
  prose:
    '10 kilometers converts to 6.2137119223733395 miles (10 km ÷ 1.609344).',
} as const;
