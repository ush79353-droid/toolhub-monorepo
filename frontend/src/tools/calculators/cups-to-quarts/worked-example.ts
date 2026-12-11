/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 US cups to US liquid quarts',
  inputs: {
    source: 'cups' as const,
    value: 8,
    cupUnit: 'usCustomary' as const,
    quartUnit: 'usLiquid' as const,
  },
  outputs: {
    cups: 8,
    quarts: 2,
    liters: 1.892705892,
    explanation: '8 US cup = 2 US qt · 1.892705892 L',
  },
  prose:
    '8 US customary cups equal 2 US liquid quarts (1.892705892 L).',
} as const;
