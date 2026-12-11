/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 US cups to US liquid pints',
  inputs: {
    source: 'cups' as const,
    value: 3,
    cupUnit: 'usCustomary' as const,
    pintUnit: 'usLiquid' as const,
  },
  outputs: {
    cups: 3,
    pints: 1.4999999999999998,
    liters: 0.7097647094999999,
    explanation: '3 US cup = 1.5 US pt · 0.7097647095 L',
  },
  prose:
    '3 US customary cups equal 1.4999999999999998 US liquid pints (0.7097647094999999 L).',
} as const;
