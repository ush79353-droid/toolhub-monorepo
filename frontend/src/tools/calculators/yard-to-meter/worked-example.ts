/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 yards to meters',
  inputs: {
    source: 'yards' as const,
    yards: 100,
    meters: null,
  },
  outputs: {
    source: 'yards' as const,
    yards: 100,
    meters: 91.44,
    explanation: '100 yd × 0.9144 = 91.44 m',
  },
  prose:
    '100 yards equals 91.44 meters (100 yd × 0.9144).',
} as const;