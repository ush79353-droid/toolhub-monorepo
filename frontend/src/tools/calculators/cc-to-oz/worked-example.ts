/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 cc to US fluid ounces',
  inputs: {
    source: 'cc' as const,
    system: 'us' as const,
    cc: 100,
    oz: null,
  },
  outputs: {
    source: 'cc' as const,
    system: 'us' as const,
    cc: 100,
    oz: 3.3814022701843,
    explanation: '100 cc ÷ 29.5735295625 = 3.381402270184 US fl oz',
  },
  prose:
    '100 cc equals 3.3814022701843 US fl oz (100 cc ÷ 29.5735295625 = 3.381402270184 US fl oz).',
} as const;
