/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 US gallons to cups',
  inputs: {
    source: 'gallons' as const,
    gallons: 2,
    cups: null,
  },
  outputs: {
    source: 'gallons',
    gallons: 2,
    cups: 32,
    explanation: '2 US gal × 16 = 32 US cups',
  },
  prose:
    '2 US gallons equal 32 US cups, using 16 cups per US gallon.',
} as const;
