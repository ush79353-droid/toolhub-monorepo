/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 meters to miles',
  inputs: {
    source: 'meters' as const,
    meters: 1000,
    miles: null,
  },
  outputs: {
    source: 'meters' as const,
    meters: 1000,
    miles: 0.621371192237334,
    explanation: '1,000 m ÷ 1609.344 = 0.62137119223733 mi',
  },
  prose:
    '1000 meters equals 0.621371192237334 miles (1,000 m ÷ 1609.344).',
} as const;
