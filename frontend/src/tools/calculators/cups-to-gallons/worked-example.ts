/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16 US cups to US gallons',
  inputs: {
    source: 'cups' as const,
    value: 16,
    cupUnit: 'usCustomary' as const,
    gallonUnit: 'usLiquid' as const,
  },
  outputs: {
    cups: 16,
    gallons: 1,
    liters: 3.785411784,
    explanation: '16 US cup = 1 US gal · 3.785411784 L',
  },
  prose:
    '16 US customary cups equal 1 US liquid gallon (3.785411784 L).',
} as const;
