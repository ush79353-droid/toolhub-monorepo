/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 US liquid pints to cups',
  inputs: {
    source: 'pints' as const,
    value: 3,
    cupUnit: 'usCustomary' as const,
    pintUnit: 'usLiquid' as const,
  },
  outputs: {
    cups: 5.999999999999999,
    pints: 3,
    liters: 1.4195294189999998,
    explanation: '3 US pt = 6 US cups · 1.419529419 L',
  },
  prose:
    '3 US liquid pints equal 6 US cups (1.419529419 L).',
} as const;
