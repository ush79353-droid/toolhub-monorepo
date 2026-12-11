/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 US cups to US fluid ounces',
  inputs: {
    source: 'cups' as const,
    value: 3,
    cupUnit: 'usCustomary' as const,
    ounceUnit: 'usFlOz' as const,
  },
  outputs: {
    cups: 3,
    ounces: 23.999999999999996,
    liters: 0.7097647094999999,
    explanation: '3 US cup = 24 US fl oz · 0.7097647095 L',
  },
  prose:
    '3 US customary cups equal 23.999999999999996 US fluid ounces (0.7097647094999999 L).',
} as const;
